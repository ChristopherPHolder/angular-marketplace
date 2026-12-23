import { Component } from '@angular/core';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { NextTierOptions, readNextTierOptions } from '../next-tier-options';

/** How the discount grows with the volume. */
@Component({
  selector: 'contract-pricing-next-tier-widget',
  imports: [AmountPipe, NumberPipe, Table, TableContainer, TextPipe],
  templateUrl: './next-tier-widget.html',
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
export class NextTierWidget {
  private readonly widget = injectWidget<NextTierOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNextTierOptions(this.widget.options);
}
