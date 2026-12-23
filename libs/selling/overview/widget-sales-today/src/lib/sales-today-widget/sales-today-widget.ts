import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { OverviewStore } from '@marketplace/selling/overview/data-access';
import { TodayFigures } from '@marketplace/selling/overview/ui';
import {
  SalesTodayOptions,
  readSalesTodayOptions,
} from '../sales-today-options';

/** What came in today, next to what is usual at this hour. */
@Component({
  selector: 'selling-sales-today-widget',
  imports: [ErrorMessage, LoadingState, TextPipe, TodayFigures],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (orders.hasValue()) {
      <selling-today-figures [orders]="orders.value()" />
    } @else if (orders.error()) {
      <core-error-message
        message="We couldn’t load your sales"
        (retry)="orders.reload()"
      />
    } @else {
      <ds-loading-state like="text" [label]="'Loading' | text" />
    }`,
  styles: `
    :host {
      display: block;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.25rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class SalesTodayWidget {
  private readonly widget = injectWidget<SalesTodayOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readSalesTodayOptions(this.widget.options);
  protected readonly orders = inject(OverviewStore).lately();
}
