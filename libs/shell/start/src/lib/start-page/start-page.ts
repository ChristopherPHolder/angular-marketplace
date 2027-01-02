import { Component, computed, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AgentAccess } from '@marketplace/core/actions/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { readTheme } from '@marketplace/core/theming/util';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { Markets } from '../markets';
import { DemoPeople } from '../demo-people/demo-people';

/** Everything this one app can be. Each card wears the look of its market. */
@Component({
  selector: 'mkt-start-page',
  imports: [
    AgentAccess,
    DemoPeople,
    ErrorMessage,
    Icon,
    RouterLink,
    Skeleton,
    SkeletonGroup,
    TextPipe,
  ],
  templateUrl: './start-page.html',
  styleUrl: './start-page.scss',
})
export class StartPage {
  private readonly api = inject(Markets);

  protected readonly markets = resource({
    id: 'markets',
    loader: () => this.api.list(),
  });
  protected readonly cards = computed(() =>
    (this.markets.hasValue() ? this.markets.value() : []).map((market) => ({
      ...market,
      style: Object.fromEntries(
        Object.entries(readTheme(market.theme).theme).map(([name, value]) => [
          `--${name}`,
          value,
        ]),
      ),
    })),
  );

  constructor() {
    inject(Seo).describe({
      title: 'One app, every marketplace',
      description:
        'Demo markets for sneakers, homes, tickets, tractors and more. The same code, with another configuration.',
    });
  }
}
