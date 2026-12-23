import { Component, input } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  App,
} from '@marketplace/entities/app/model';

/** What helps to decide, without what the page says anyway. */
@Component({
  selector: 'developers-app-details-page-facts',
  imports: [ChoicePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './app-details-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class AppDetailsPageFacts {
  readonly app = input.required<App>();
  protected readonly categoryOptions = APP_CATEGORY_OPTIONS;
  protected readonly pricingOptions = APP_PRICING_OPTIONS;
}
