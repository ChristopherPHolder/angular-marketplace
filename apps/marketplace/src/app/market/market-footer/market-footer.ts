import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { LanguageSwitch } from '../language-switch/language-switch';

interface ServiceLink {
  readonly label: string;
  readonly path: string;
  readonly module: string;
  /** Left out when this one is on: it says the same. */
  readonly unless?: string;
}

const SERVICE: readonly ServiceLink[] = [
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
  { label: 'Help', path: 'communication/help', module: 'communication/help' },
  {
    label: 'Contact us',
    path: 'company-site/contact',
    module: 'company-site/contact',
  },
  {
    label: 'Contact us',
    path: 'communication/cases',
    module: 'communication/cases',
    unless: 'company-site/contact',
  },
  {
    label: 'Privacy',
    path: 'account/privacy',
    module: 'account/privacy',
  },
];

@Component({
  selector: 'mkt-market-footer',
  imports: [LanguageSwitch, MarketLink, RouterLink, TextPipe],
  templateUrl: './market-footer.html',
  styleUrl: './market-footer.scss',
})
export class MarketFooter {
  private readonly modules = inject(Modules);
  protected readonly navigation = inject(Navigation);
  protected readonly market = inject(MarketStore).configuration;

  protected service() {
    return SERVICE.filter(
      ({ module, unless }) =>
        this.modules.isOn(module) && !(unless && this.modules.isOn(unless)),
    );
  }
}
