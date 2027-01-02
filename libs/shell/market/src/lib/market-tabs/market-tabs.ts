import { Component, computed, inject } from '@angular/core';
import { RouterLinkActive } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon, isIconName } from '@marketplace/design-system/icon';

/** The few places a phone keeps within reach of the thumb. Nothing on a large screen. */
@Component({
  selector: 'mkt-market-tabs',
  imports: [Icon, MarketLink, RouterLinkActive, TextPipe],
  template: `<nav [attr.aria-label]="'Most used' | text">
    @for (tab of tabs(); track tab.path) {
      <a
        routerLinkActive="here"
        ariaCurrentWhenActive="page"
        [routerLinkActiveOptions]="{
          paths: tab.path ? 'subset' : 'exact',
          queryParams: 'ignored',
          matrixParams: 'ignored',
          fragment: 'ignored',
        }"
        [class.out]="tab.stands === 'out'"
        [coreMarketLink]="tab.path"
      >
        <span><ds-icon [name]="tab.icon" [size]="22" /></span>
        {{ tab.label | text }}
      </a>
    }
  </nav>`,
  styleUrl: './market-tabs.scss',
})
export class MarketTabs {
  private readonly market = inject(MarketStore).configuration;
  protected readonly tabs = computed(() =>
    (this.market().identity?.tabs ?? []).flatMap((tab) =>
      isIconName(tab.icon) ? [{ ...tab, icon: tab.icon }] : [],
    ),
  );
}
