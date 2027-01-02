import {
  Component,
  DOCUMENT,
  PLATFORM_ID,
  computed,
  inject,
  input,
  resource,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Connections } from '../connections';
import { DemoPeople } from '../demo-people/demo-people';
import { Markets } from '../markets';

const REASONS: Readonly<Record<number, string>> = {
  400: 'This question is too old. Connect again in your agent.',
  403: 'Agents can’t work for an account that people share. Sign in with one of your own.',
};
const whyNot = (error: unknown) =>
  REASONS[(error as Partial<ApiError> | undefined)?.status ?? 0] ??
  'That didn’t work. Try it again in a moment.';

/**
 * Where an agent sends somebody to ask whether it may work for them. The
 * address holds the question, signed by our server, and goes back as it came.
 */
@Component({
  selector: 'mkt-connect-page',
  imports: [
    Alert,
    Button,
    DemoPeople,
    ErrorMessage,
    RouterLink,
    Skeleton,
    TextPipe,
  ],
  templateUrl: './connect-page.html',
  styleUrl: './connect-page.scss',
})
export class ConnectPage {
  private readonly connections = inject(Connections);
  private readonly api = inject(Markets);
  private readonly location = inject(DOCUMENT).location;

  /** From the address: why the agent couldn't even ask. */
  readonly error = input<string>();

  protected readonly user = inject(Session).user;
  /** Exactly as it came: another order of the same would be another question. */
  private readonly asking = isPlatformBrowser(inject(PLATFORM_ID))
    ? this.location.search.slice(1)
    : '';
  /** To be asked again, once somebody signed in. */
  protected readonly again = `/connect?${this.asking}`;

  protected readonly program = resource({
    params: () => (!this.error() && this.asking) || undefined,
    loader: ({ params }) => this.connections.whoAsks(params),
  });
  protected readonly isBroken = computed(
    () =>
      Boolean(this.error()) ||
      (this.program.error() as Partial<ApiError> | undefined)?.status === 400,
  );
  /** Any market signs people in. */
  protected readonly markets = resource({
    id: 'markets',
    loader: () => this.api.list(),
  });
  protected readonly market = computed(() =>
    this.markets.hasValue() ? this.markets.value()[0]?.market : undefined,
  );
  protected readonly deciding = new Attempt(whyNot);

  constructor() {
    inject(Seo).describe({
      title: 'Let an agent in',
      description: 'An agent asks whether it may work for you.',
      isPrivate: true,
    });
  }

  protected async decide(isAllowed: boolean): Promise<void> {
    await this.deciding.run(async () => {
      const goTo = await this.connections.answer(this.asking, isAllowed);
      // Out of the app, to the agent that waits for it.
      this.location.assign(goTo);
    });
  }
}
