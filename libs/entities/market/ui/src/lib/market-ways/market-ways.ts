import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

import { MarketBoard } from '../market-board/market-board';
import { MarketMonth } from '../market-month/market-month';
import { MarketTimeline } from '../market-timeline/market-timeline';
import { MarketPlaces } from '../market-places/market-places';
import { MarketComparison } from '../market-comparison/market-comparison';
import { MarketBreakdown } from '../market-breakdown/market-breakdown';
import { MarketFigures } from '../market-figures/market-figures';
import { MarketWall } from '../market-wall/market-wall';
import { MarketListSheet } from '../market-list-sheet/market-list-sheet';
import { MarketBulk } from '../market-bulk/market-bulk';

/** The markets of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-market-ways',
  imports: [
    MarketBoard,
    MarketBreakdown,
    MarketBulk,
    MarketComparison,
    MarketFigures,
    MarketListSheet,
    MarketMonth,
    MarketPlaces,
    MarketTimeline,
    MarketWall,
    TextPipe,
  ],
  templateUrl: './market-ways.html',
  styleUrl: './market-ways.scss',
})
export class MarketWays {
  readonly markets = input.required<readonly Market[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Market['status'];
  }>();

  protected readonly way = signal('list');
}
