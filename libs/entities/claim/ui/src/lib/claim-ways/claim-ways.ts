import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Claim } from '@marketplace/entities/claim/model';

import { ClaimBoard } from '../claim-board/claim-board';
import { ClaimMonth } from '../claim-month/claim-month';
import { ClaimTimeline } from '../claim-timeline/claim-timeline';
import { ClaimComparison } from '../claim-comparison/claim-comparison';
import { ClaimBreakdown } from '../claim-breakdown/claim-breakdown';
import { ClaimWall } from '../claim-wall/claim-wall';
import { ClaimListSheet } from '../claim-list-sheet/claim-list-sheet';
import { ClaimBulk } from '../claim-bulk/claim-bulk';

/** The claims of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-claim-ways',
  imports: [
    ClaimBoard,
    ClaimBreakdown,
    ClaimBulk,
    ClaimComparison,
    ClaimListSheet,
    ClaimMonth,
    ClaimTimeline,
    ClaimWall,
    TextPipe,
  ],
  templateUrl: './claim-ways.html',
  styleUrl: './claim-ways.scss',
})
export class ClaimWays {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Claim['status'];
  }>();

  protected readonly way = signal('list');
}
