import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Document } from '@marketplace/entities/document/model';

import { DocumentBoard } from '../document-board/document-board';
import { DocumentMonth } from '../document-month/document-month';
import { DocumentTimeline } from '../document-timeline/document-timeline';
import { DocumentComparison } from '../document-comparison/document-comparison';
import { DocumentBreakdown } from '../document-breakdown/document-breakdown';
import { DocumentFigures } from '../document-figures/document-figures';
import { DocumentListSheet } from '../document-list-sheet/document-list-sheet';
import { DocumentBulk } from '../document-bulk/document-bulk';

/** The documents of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-document-ways',
  imports: [
    DocumentBoard,
    DocumentBreakdown,
    DocumentBulk,
    DocumentComparison,
    DocumentFigures,
    DocumentListSheet,
    DocumentMonth,
    DocumentTimeline,
    TextPipe,
  ],
  templateUrl: './document-ways.html',
  styleUrl: './document-ways.scss',
})
export class DocumentWays {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Document['status'];
  }>();

  protected readonly way = signal('list');
}
