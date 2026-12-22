import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MenuList } from '@marketplace/core/navigation/ui';
import { NotificationOutlet } from '@marketplace/core/notifications/ui';
import { OfflineBanner } from '@marketplace/core/offline/ui';
import { MarketFooter } from '../market-footer/market-footer';
import { MarketHeader } from '../market-header/market-header';
import { menuFor } from '../menu-for';

/** Everything around a market's pages. */
@Component({
  selector: 'mkt-market-frame',
  imports: [
    FrameLayout,
    MarketFooter,
    MarketHeader,
    MenuList,
    NotificationOutlet,
    OfflineBanner,
    RouterOutlet,
    Slot,
  ],
  templateUrl: './market-frame.html',
})
export class MarketFrame {
  protected readonly actions = inject(Actions);
  protected readonly navigation = inject(Navigation);
  private readonly market = inject(MarketStore);

  protected readonly frame = computed(() => this.market.configuration().frame);
  protected readonly menu = computed(() => menuFor(this.frame()));
}
