import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  RequestsOpenOptions,
  readRequestsOpenOptions,
} from '../requests-open-options';

/** What authorities asked for and is still open. */
@Component({
  selector: 'trust-safety-requests-open-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './requests-open-widget.html',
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
export class RequestsOpenWidget {
  private readonly widget = injectWidget<RequestsOpenOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRequestsOpenOptions(this.widget.options);
}
