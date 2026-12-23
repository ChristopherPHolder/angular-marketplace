import { Component } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  RequestTypesOptions,
  readRequestTypesOptions,
} from '../request-types-options';

/** What can be asked for, and how long it takes. */
@Component({
  selector: 'procurement-request-types-widget',
  imports: [NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './request-types-widget.html',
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
export class RequestTypesWidget {
  private readonly widget = injectWidget<RequestTypesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRequestTypesOptions(this.widget.options);
}
