import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  DisputedLinesOptions,
  readDisputedLinesOptions,
} from '../disputed-lines-options';

/** Lines on invoices that sellers object to. */
@Component({
  selector: 'commissions-disputed-lines-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './disputed-lines-widget.html',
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
export class DisputedLinesWidget {
  private readonly widget = injectWidget<DisputedLinesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readDisputedLinesOptions(this.widget.options);
}
