import { Component, computed, inject } from '@angular/core';
import {
  CompanyTextPipe,
  ReachablePipe,
} from '@marketplace/company-site/parts/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { OpeningOptions, readOpeningOptions } from '../opening-options';

/**
 * What a page about the company opens with, and its title. A picture stands
 * beside the words or behind them. Without one, the name of the company does.
 */
@Component({
  selector: 'company-site-opening-widget',
  imports: [Button, CompanyTextPipe, MarketLink, ReachablePipe],
  templateUrl: './opening-widget.html',
  styleUrl: './opening-widget.scss',
  host: { '[attr.data-design]': 'design' },
})
export class OpeningWidget {
  private readonly widget = injectWidget<OpeningOptions>();
  private readonly market = inject(MarketStore);

  protected readonly options = readOpeningOptions(this.widget.options);
  protected readonly design = this.options.picture
    ? (this.widget.design ?? 'picture-beside')
    : 'name-in-large';
  protected readonly company = computed(() => this.market.configuration().name);
}
