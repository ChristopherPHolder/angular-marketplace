import { Component, computed, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore, forScreen } from '@marketplace/core/configuration/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import { ScreenSize } from '@marketplace/core/layout/util';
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
  private readonly screen = inject(ScreenSize).screen;

  protected readonly frame = computed(() =>
    forScreen(this.market.configuration().frame, this.screen()),
  );
  protected readonly menu = computed(() =>
    menuFor(this.frame(), this.screen()),
  );
  /** A rail is a tab bar on its side, which `styles.scss` turns. */
  protected readonly arrange = computed(() => {
    const menu = this.menu();
    return menu === 'rail' ? 'tabs' : menu;
  });
}
