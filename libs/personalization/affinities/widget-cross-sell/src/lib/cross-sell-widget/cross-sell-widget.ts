import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CrossSellOptions, readCrossSellOptions } from '../cross-sell-options';

/** What people buy together. */
@Component({
  selector: 'personalization-cross-sell-widget',
  imports: [Table, TableContainer, TextPipe],
  templateUrl: './cross-sell-widget.html',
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
export class CrossSellWidget {
  private readonly widget = injectWidget<CrossSellOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readCrossSellOptions(this.widget.options);
}
