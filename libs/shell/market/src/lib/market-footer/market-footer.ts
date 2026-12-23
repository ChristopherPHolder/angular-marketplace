import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { Navigation } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { LanguageSwitch } from '../language-switch/language-switch';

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
    return SERVICE.filter(({ module }) => this.modules.isOn(module));
  }
}
