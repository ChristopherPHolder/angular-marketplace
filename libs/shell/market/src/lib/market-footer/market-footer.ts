import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import {
  CHOSEN_MARKET,
  Navigation,
  OpenPlace,
} from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetHost } from '@marketplace/core/widgets/ui';
import { Icon } from '@marketplace/design-system/icon';
import { LanguageSwitch } from '../language-switch/language-switch';
import { SocialLinks } from '../social-links/social-links';

const SERVICE = [
  {
    label: 'The company',
    path: 'company-site/home',
    module: 'company-site/home',
  },
  { label: 'Press', path: 'company-site/press', module: 'company-site/press' },
  {
    label: 'Jobs',
    path: 'company-site/careers',
    module: 'company-site/careers',
  },
  {
    label: 'Prices',
    path: 'company-site/pricing',
    module: 'company-site/pricing',
  },
  {
    label: 'Contact us',
    path: 'company-site/contact',
    module: 'company-site/contact',
  },
  {
    label: 'Privacy',
    path: 'account/privacy',
    module: 'account/privacy',
  },
] as const;

const WHILE_PAYING: readonly string[] = [
  'company-site/contact',
  'account/privacy',
];

@Component({
  selector: 'mkt-market-footer',
  imports: [
    Icon,
    LanguageSwitch,
    MarketLink,
    SocialLinks,
    TextPipe,
    WidgetHost,
  ],
  templateUrl: './market-footer.html',
  styleUrl: './market-footer.scss',
})
export class MarketFooter {
  private readonly modules = inject(Modules);
  protected readonly navigation = inject(Navigation);
  protected readonly market = inject(MarketStore).configuration;
  protected readonly identity = computed(() => this.market().identity ?? {});
  /** What the market itself says here. Without it, the app says it is a demo. */
  protected readonly choices = computed(() => this.identity().footer);
  protected readonly dialled = computed(() =>
    this.identity().phone?.replace(/[^\d+]/g, ''),
  );

  /** The site is this market, so there are no others to go to. */
  protected readonly isOnlyMarket = inject(CHOSEN_MARKET) !== undefined;

  /** Somebody pays: only what they may need for that stays. */
  protected readonly isCalm = inject(OpenPlace).isCalm;

  protected service() {
    return SERVICE.filter(
      ({ module }) =>
        this.modules.isOn(module) &&
        (!this.isCalm() || WHILE_PAYING.includes(module)),
    );
  }
}
