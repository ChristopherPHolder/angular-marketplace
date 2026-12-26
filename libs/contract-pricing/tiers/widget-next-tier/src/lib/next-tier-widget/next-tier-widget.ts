import { Component } from '@angular/core';
import {
  AmountPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { NextTierOptions, readNextTierOptions } from '../next-tier-options';

/** How the discount grows with the volume. */
@Component({
  selector: 'contract-pricing-next-tier-widget',
  imports: [
    AmountPipe,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './next-tier-widget.html',
})
export class NextTierWidget {
  private readonly widget = injectWidget<NextTierOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readNextTierOptions(this.widget.options);
}
