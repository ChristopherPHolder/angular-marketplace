import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Offer } from '@marketplace/entities/offer/model';

import { OfferBoard } from '../offer-board/offer-board';
import { OfferMonth } from '../offer-month/offer-month';
import { OfferTimeline } from '../offer-timeline/offer-timeline';
import { OfferComparison } from '../offer-comparison/offer-comparison';
import { OfferBreakdown } from '../offer-breakdown/offer-breakdown';
import { OfferFigures } from '../offer-figures/offer-figures';
import { OfferListSheet } from '../offer-list-sheet/offer-list-sheet';
import { OfferBulk } from '../offer-bulk/offer-bulk';

/** The offers of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-offer-ways',
  imports: [
    OfferBoard,
    OfferBreakdown,
    OfferBulk,
    OfferComparison,
    OfferFigures,
    OfferListSheet,
    OfferMonth,
    OfferTimeline,
    TextPipe,
  ],
  templateUrl: './offer-ways.html',
  styleUrl: './offer-ways.scss',
})
export class OfferWays {
  readonly offers = input.required<readonly Offer[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Offer['status'];
  }>();

  protected readonly way = signal('list');
}
