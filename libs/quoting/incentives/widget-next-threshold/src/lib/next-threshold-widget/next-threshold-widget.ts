import { Component } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  NextThresholdOptions,
  readNextThresholdOptions,
} from '../next-threshold-options';

/** What the next step pays. */
@Component({
  selector: 'quoting-next-threshold-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './next-threshold-widget.html',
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
export class NextThresholdWidget {
  private readonly widget = injectWidget<NextThresholdOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNextThresholdOptions(this.widget.options);
}
