import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import {
  GrowthVersusPlanOptions,
  readGrowthVersusPlanOptions,
} from '../growth-versus-plan-options';

/** How the accounts grow compared with what was agreed. */
@Component({
  selector: 'seller-relations-growth-versus-plan-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './growth-versus-plan-widget.html',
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
export class GrowthVersusPlanWidget {
  private readonly widget = injectWidget<GrowthVersusPlanOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readGrowthVersusPlanOptions(this.widget.options);
}
