import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Release } from '@marketplace/entities/release/model';

import { ReleaseBoard } from '../release-board/release-board';
import { ReleaseMonth } from '../release-month/release-month';
import { ReleaseTimeline } from '../release-timeline/release-timeline';
import { ReleaseComparison } from '../release-comparison/release-comparison';
import { ReleaseBreakdown } from '../release-breakdown/release-breakdown';
import { ReleaseFigures } from '../release-figures/release-figures';
import { ReleaseListSheet } from '../release-list-sheet/release-list-sheet';
import { ReleaseBulk } from '../release-bulk/release-bulk';

/** The releases of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-release-ways',
  imports: [
    ReleaseBoard,
    ReleaseBreakdown,
    ReleaseBulk,
    ReleaseComparison,
    ReleaseFigures,
    ReleaseListSheet,
    ReleaseMonth,
    ReleaseTimeline,
    TextPipe,
  ],
  templateUrl: './release-ways.html',
  styleUrl: './release-ways.scss',
})
export class ReleaseWays {
  readonly releases = input.required<readonly Release[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Release['status'];
  }>();

  protected readonly way = signal('list');
}
