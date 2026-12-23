import { Component } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PeakDatesOptions, readPeakDatesOptions } from '../peak-dates-options';

/** When to be ready. */
@Component({
  selector: 'seller-success-peak-dates-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './peak-dates-widget.html',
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
export class PeakDatesWidget {
  private readonly widget = injectWidget<PeakDatesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPeakDatesOptions(this.widget.options);
}
