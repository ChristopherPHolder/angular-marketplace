import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketDetailPanel } from '../market-detail-panel/market-detail-panel';
import { MarketPrintSheet } from '../market-print-sheet/market-print-sheet';
import { MarketQuickEdit } from '../market-quick-edit/market-quick-edit';
import { MarketActivity } from '../market-activity/market-activity';
import { MarketFlow } from '../market-flow/market-flow';

/** More ways to look at one market. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-market-inspector',
  imports: [
    MarketActivity,
    MarketDetailPanel,
    MarketFlow,
    MarketPrintSheet,
    MarketQuickEdit,
    TextPipe,
  ],
  templateUrl: './market-inspector.html',
  styleUrl: './market-inspector.scss',
})
export class MarketInspector {
  readonly market = input.required<Market>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Market>>();

  protected readonly way = signal('');
}
