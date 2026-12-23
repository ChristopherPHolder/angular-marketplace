import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  NextFilingOptions,
  readNextFilingOptions,
} from '../next-filing-options';

/** What has to be filed and when. */
@Component({
  selector: 'commissions-next-filing-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './next-filing-widget.html',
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
export class NextFilingWidget {
  private readonly widget = injectWidget<NextFilingOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNextFilingOptions(this.widget.options);
}
