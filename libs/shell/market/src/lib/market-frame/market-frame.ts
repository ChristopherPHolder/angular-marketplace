import { Component, computed, inject, resource } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Consent } from '@marketplace/core/consent/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import {
  Navigation,
  OpenPlace,
} from '@marketplace/core/navigation/data-access';
import { MenuList } from '@marketplace/core/navigation/ui';
import { Modules } from '@marketplace/core/modules/util';
import { NotificationOutlet } from '@marketplace/core/notifications/ui';
import { OfflineBanner } from '@marketplace/core/offline/ui';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { WidgetRegistry } from '@marketplace/core/widgets/util';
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
    WidgetHost,
  ],
  templateUrl: './market-frame.html',
  styles: `
    /* So the end of a page can be scrolled out from behind the question. */
    :host(.asks) {
      display: block;
      padding-block-end: 14rem;
    }
    @media (width < 48rem) {
      :host(.asks) {
        padding-block-end: 19rem;
      }
    }
  `,
  host: { '[class.asks]': 'asksVisitors()' },
})
export class MarketFrame {
  protected readonly actions = inject(Actions);
  protected readonly navigation = inject(Navigation);
  protected readonly place = inject(OpenPlace);
  private readonly market = inject(MarketStore);

  protected readonly frame = computed(() => this.market.configuration().frame);
  protected readonly menu = computed(() => menuFor(this.frame()));

  private readonly consent = inject(Consent);
  private readonly modules = inject(Modules);
  protected readonly asksVisitors = computed(
    () => this.modules.isOn('account/privacy') && this.consent.isOpen(),
  );
  protected readonly question = { widget: 'account/privacy/consent-banner' };

  constructor() {
    const widgets = inject(WidgetRegistry);
    // It stands on no page, so no page loads it.
    resource({
      params: () => this.asksVisitors() || undefined,
      loader: () => widgets.preload([this.question.widget]),
    });
  }
}
