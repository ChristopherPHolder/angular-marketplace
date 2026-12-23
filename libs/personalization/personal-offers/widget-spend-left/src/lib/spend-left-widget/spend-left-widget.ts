import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SpendLeftOptions, readSpendLeftOptions } from '../spend-left-options';

/** What is left of the budget for offers. */
@Component({
  selector: 'personalization-spend-left-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './spend-left-widget.html',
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
    th {
      font-weight: 400;
      text-align: start;
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class SpendLeftWidget {
  private readonly widget = injectWidget<SpendLeftOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readSpendLeftOptions(this.widget.options);
}
