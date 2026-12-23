import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { RateCard } from '@marketplace/entities/rate-card/model';

import { RateCardBoard } from '../rate-card-board/rate-card-board';
import { RateCardMonth } from '../rate-card-month/rate-card-month';
import { RateCardTimeline } from '../rate-card-timeline/rate-card-timeline';
import { RateCardComparison } from '../rate-card-comparison/rate-card-comparison';
import { RateCardBreakdown } from '../rate-card-breakdown/rate-card-breakdown';
import { RateCardFigures } from '../rate-card-figures/rate-card-figures';
import { RateCardListSheet } from '../rate-card-list-sheet/rate-card-list-sheet';
import { RateCardBulk } from '../rate-card-bulk/rate-card-bulk';

/** The rate cards of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-rate-card-ways',
  imports: [
    RateCardBoard,
    RateCardBreakdown,
    RateCardBulk,
    RateCardComparison,
    RateCardFigures,
    RateCardListSheet,
    RateCardMonth,
    RateCardTimeline,
    TextPipe,
  ],
  templateUrl: './rate-card-ways.html',
  styleUrl: './rate-card-ways.scss',
})
export class RateCardWays {
  readonly rateCards = input.required<readonly RateCard[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: RateCard['status'];
  }>();

  protected readonly way = signal('list');
}
