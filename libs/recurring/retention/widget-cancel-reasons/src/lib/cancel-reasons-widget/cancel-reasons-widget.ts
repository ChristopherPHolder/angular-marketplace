import { Component } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  CancelReasonsOptions,
  readCancelReasonsOptions,
} from '../cancel-reasons-options';

/** What we hear most when somebody leaves. */
@Component({
  selector: 'recurring-cancel-reasons-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './cancel-reasons-widget.html',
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
export class CancelReasonsWidget {
  private readonly widget = injectWidget<CancelReasonsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readCancelReasonsOptions(this.widget.options);
}
