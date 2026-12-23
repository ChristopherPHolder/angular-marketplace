import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  AverageRateOptions,
  readAverageRateOptions,
} from '../average-rate-options';

/** The usual rate of the largest departments. */
@Component({
  selector: 'commissions-average-rate-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './average-rate-widget.html',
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
export class AverageRateWidget {
  private readonly widget = injectWidget<AverageRateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readAverageRateOptions(this.widget.options);
}
