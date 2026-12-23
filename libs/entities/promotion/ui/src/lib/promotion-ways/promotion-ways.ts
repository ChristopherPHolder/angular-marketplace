import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Promotion } from '@marketplace/entities/promotion/model';

import { PromotionBoard } from '../promotion-board/promotion-board';
import { PromotionMonth } from '../promotion-month/promotion-month';
import { PromotionTimeline } from '../promotion-timeline/promotion-timeline';
import { PromotionComparison } from '../promotion-comparison/promotion-comparison';
import { PromotionBreakdown } from '../promotion-breakdown/promotion-breakdown';
import { PromotionFigures } from '../promotion-figures/promotion-figures';
import { PromotionListSheet } from '../promotion-list-sheet/promotion-list-sheet';
import { PromotionBulk } from '../promotion-bulk/promotion-bulk';

/** The promotions of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-promotion-ways',
  imports: [
    PromotionBoard,
    PromotionBreakdown,
    PromotionBulk,
    PromotionComparison,
    PromotionFigures,
    PromotionListSheet,
    PromotionMonth,
    PromotionTimeline,
    TextPipe,
  ],
  templateUrl: './promotion-ways.html',
  styleUrl: './promotion-ways.scss',
})
export class PromotionWays {
  readonly promotions = input.required<readonly Promotion[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Promotion['status'];
  }>();

  protected readonly way = signal('list');
}
