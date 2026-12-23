import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Partner } from '@marketplace/entities/partner/model';

import { PartnerBoard } from '../partner-board/partner-board';
import { PartnerMonth } from '../partner-month/partner-month';
import { PartnerTimeline } from '../partner-timeline/partner-timeline';
import { PartnerPlaces } from '../partner-places/partner-places';
import { PartnerComparison } from '../partner-comparison/partner-comparison';
import { PartnerBreakdown } from '../partner-breakdown/partner-breakdown';
import { PartnerFigures } from '../partner-figures/partner-figures';
import { PartnerWall } from '../partner-wall/partner-wall';
import { PartnerListSheet } from '../partner-list-sheet/partner-list-sheet';
import { PartnerBulk } from '../partner-bulk/partner-bulk';

/** The partners of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-partner-ways',
  imports: [
    PartnerBoard,
    PartnerBreakdown,
    PartnerBulk,
    PartnerComparison,
    PartnerFigures,
    PartnerListSheet,
    PartnerMonth,
    PartnerPlaces,
    PartnerTimeline,
    PartnerWall,
    TextPipe,
  ],
  templateUrl: './partner-ways.html',
  styleUrl: './partner-ways.scss',
})
export class PartnerWays {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Partner['status'];
  }>();

  protected readonly way = signal('list');
}
