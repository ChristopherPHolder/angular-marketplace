import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SourceConnection } from '@marketplace/entities/source-connection/model';

import { SourceConnectionBoard } from '../source-connection-board/source-connection-board';
import { SourceConnectionMonth } from '../source-connection-month/source-connection-month';
import { SourceConnectionTimeline } from '../source-connection-timeline/source-connection-timeline';
import { SourceConnectionComparison } from '../source-connection-comparison/source-connection-comparison';
import { SourceConnectionBreakdown } from '../source-connection-breakdown/source-connection-breakdown';
import { SourceConnectionFigures } from '../source-connection-figures/source-connection-figures';
import { SourceConnectionListSheet } from '../source-connection-list-sheet/source-connection-list-sheet';
import { SourceConnectionBulk } from '../source-connection-bulk/source-connection-bulk';

/** The connected sources of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-source-connection-ways',
  imports: [
    SourceConnectionBoard,
    SourceConnectionBreakdown,
    SourceConnectionBulk,
    SourceConnectionComparison,
    SourceConnectionFigures,
    SourceConnectionListSheet,
    SourceConnectionMonth,
    SourceConnectionTimeline,
    TextPipe,
  ],
  templateUrl: './source-connection-ways.html',
  styleUrl: './source-connection-ways.scss',
})
export class SourceConnectionWays {
  readonly sourceConnections = input.required<readonly SourceConnection[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: SourceConnection['status'];
  }>();

  protected readonly way = signal('list');
}
