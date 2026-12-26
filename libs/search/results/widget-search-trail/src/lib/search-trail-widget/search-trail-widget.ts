import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import {
  SearchTrailOptions,
  readSearchTrailOptions,
} from '../search-trail-options';

/** From the start of the market to what somebody is looking for now. */
@Component({
  selector: 'search-search-trail-widget',
  imports: [Breadcrumb, TextPipe],
  providers: [provideSharedSearch()],
  template: `<ds-breadcrumb
    [label]="'Where you are' | text"
    [moreLabel]="'Show the steps in between' | text"
    [items]="steps()"
  />`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SearchTrailWidget {
  private readonly widget = injectWidget<SearchTrailOptions>();
  private readonly options = readSearchTrailOptions(this.widget.options);
  private readonly market = inject(MarketStore).configuration;
  private readonly texts = inject(Texts);
  private readonly search = injectSearch<unknown>();

  protected readonly steps = computed((): readonly BreadcrumbItem[] => {
    const { market, catalog } = this.market();
    const { type } = this.search.query().filters;
    const label = Array.isArray(type) ? catalog[type[0]]?.label : undefined;
    const steps = [
      { label: this.texts.text('Home'), link: marketUrl(market, '') },
      {
        label: this.texts.text(this.options.results),
        link: marketUrl(market, 'search/results'),
      },
    ];
    // Where one kind is chosen, that is where somebody is.
    return label ? [...steps, { label: this.texts.text(label) }] : steps;
  });
}
