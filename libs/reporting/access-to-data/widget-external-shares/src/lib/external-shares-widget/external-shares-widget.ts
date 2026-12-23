import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  ExternalSharesOptions,
  readExternalSharesOptions,
} from '../external-shares-options';

/** Reports shared outside the company. */
@Component({
  selector: 'reporting-external-shares-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './external-shares-widget.html',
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
export class ExternalSharesWidget {
  private readonly widget = injectWidget<ExternalSharesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readExternalSharesOptions(this.widget.options);
}
