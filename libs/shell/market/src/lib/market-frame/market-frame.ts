import { Component, computed, inject, resource } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Actions } from '@marketplace/core/actions/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Consent } from '@marketplace/core/consent/util';
import { FrameLayout, Slot } from '@marketplace/core/layout/ui';
import { Languages } from '@marketplace/core/localization/data-access';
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
import { MarketTabs } from '../market-tabs/market-tabs';
import { MarketHeader } from '../market-header/market-header';
import { menuFor } from '../menu-for';

/** Everything around a market's pages. */
@Component({
  selector: 'mkt-market-frame',
  imports: [
    FrameLayout,
    MarketFooter,
    MarketHeader,
    MarketTabs,
    MenuList,
    NotificationOutlet,
    OfflineBanner,
    RouterOutlet,
    Slot,
    WidgetHost,
  ],
  templateUrl: './market-frame.html',
})
export class MarketFrame {
  protected readonly actions = inject(Actions);
  protected readonly navigation = inject(Navigation);
  protected readonly place = inject(OpenPlace);
  private readonly market = inject(MarketStore);

  protected readonly frame = computed(() => this.market.configuration().frame);
  /** Where somebody pays, nothing leads away. */
  protected readonly hasTabs = computed(
    () =>
      !!this.market.configuration().identity?.tabs?.length &&
      !this.place.isCalm() &&
      !this.place.isAlone(),
  );
  protected readonly menu = computed(() => menuFor(this.frame()));

  private readonly consent = inject(Consent);
  private readonly modules = inject(Modules);
  private readonly widgets = inject(WidgetRegistry);
  private readonly languages = inject(Languages);
  /**
   * What a visit may be used for. It stands on no page, so no page brings its
   * code or its texts: without waiting for both, it would ask in English first.
   */
  protected readonly question = resource({
    params: () =>
      (this.modules.isOn('account/privacy') &&
        this.consent.isOpen() &&
        // Whoever isn't asked has said no.
        !this.place.isAlone()) ||
      undefined,
    loader: async () => {
      const widget = 'account/privacy/consent-banner';
      await Promise.all([
        this.widgets.preload([widget]),
        this.languages.complete(),
      ]);
      return { widget };
    },
  });
}
