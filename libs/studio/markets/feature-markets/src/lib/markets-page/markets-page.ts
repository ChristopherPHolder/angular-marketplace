import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { MarketsStore } from '@marketplace/studio/markets/data-access';
import { MarketTile } from '@marketplace/studio/markets/ui';

/** Every market, in its own colors, and those that somebody is still setting up. */
@Component({
  selector: 'studio-markets-page',
  imports: [
    Badge,
    Button,
    ErrorMessage,
    Icon,
    MarketLink,
    MarketTile,
    PageHeading,
    PageLayout,
    RouterLink,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './markets-page.html',
  styleUrl: './markets-page.scss',
})
export class MarketsPage {
  private readonly permissions = inject(Permissions);
  private readonly store = inject(MarketStore);
  private readonly all = inject(MarketsStore);
  protected readonly markets = this.all.markets();
  /** Still being set up. They lead to where that goes on. */
  protected readonly unopened = this.all.unopened();
  protected readonly current = computed(
    () => this.store.configuration().market,
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.markets.manage'),
  );

  constructor() {
    describePage(() => ({
      title: 'Markets',
      description: 'Every market this app runs. Open one to change it.',
      isPrivate: true,
    }));
  }
}
