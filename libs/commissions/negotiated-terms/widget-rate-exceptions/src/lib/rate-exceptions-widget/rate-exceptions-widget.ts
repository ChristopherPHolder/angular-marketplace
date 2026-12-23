import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  RateExceptionsOptions,
  readRateExceptionsOptions,
} from '../rate-exceptions-options';

/** Sellers who pay something other than the usual rate. */
@Component({
  selector: 'commissions-rate-exceptions-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './rate-exceptions-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class RateExceptionsWidget {
  private readonly widget = injectWidget<RateExceptionsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRateExceptionsOptions(this.widget.options);
}
