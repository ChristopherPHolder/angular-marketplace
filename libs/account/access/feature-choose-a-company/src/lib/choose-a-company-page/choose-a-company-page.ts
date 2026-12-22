import {
  Component,
  computed,
  inject,
  linkedSignal,
  resource,
} from '@angular/core';
import { WayBack } from '@marketplace/account/access/data-access';
import { AccessCard } from '@marketplace/account/access/ui';
import { Companies } from '@marketplace/core/authentication/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { LoadingState } from '@marketplace/design-system/skeleton';

const MYSELF = 'myself';

/** For whom somebody buys and sells from now on. Each company says what they may do there. */
@Component({
  selector: 'account-choose-a-company-page',
  imports: [
    AccessCard,
    Button,
    ErrorMessage,
    LoadingState,
    PageLayout,
    Radio,
    RadioOption,
    Slot,
    TextPipe,
  ],
  templateUrl: './choose-a-company-page.html',
})
export class ChooseACompanyPage {
  private readonly api = inject(Companies);
  private readonly wayBack = inject(WayBack);
  protected readonly user = inject(Session).user;

  protected readonly companies = resource({
    params: () => this.user()?.id,
    loader: () => this.api.list(),
  });
  private readonly current = computed(() => {
    const all = this.companies.hasValue() ? this.companies.value() : [];
    return all.find(({ isCurrent }) => isCurrent)?.id ?? MYSELF;
  });
  protected readonly chosen = linkedSignal(this.current);
  protected readonly isNew = computed(() => this.chosen() !== this.current());
  protected readonly switching = new Attempt();
  protected readonly myself = MYSELF;

  constructor() {
    describePage(() => ({ title: 'Who do you act for?', isPrivate: true }));
  }

  /**
   * Not back to where they were: that page may show what only the other
   * company knows, or be one they can't open any more.
   */
  protected async actFor(): Promise<void> {
    const id = this.chosen();
    const isDone = await this.switching.run(() =>
      this.api.actFor(id === MYSELF ? undefined : id),
    );
    if (isDone) await this.wayBack.follow(undefined);
  }
}
