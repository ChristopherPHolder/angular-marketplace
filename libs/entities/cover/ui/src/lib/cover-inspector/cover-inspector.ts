import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

import { CoverDetailPanel } from '../cover-detail-panel/cover-detail-panel';
import { CoverPrintSheet } from '../cover-print-sheet/cover-print-sheet';
import { CoverQuickEdit } from '../cover-quick-edit/cover-quick-edit';
import { CoverActivity } from '../cover-activity/cover-activity';
import { CoverFlow } from '../cover-flow/cover-flow';

/** More ways to look at one cover. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-cover-inspector',
  imports: [
    CoverActivity,
    CoverDetailPanel,
    CoverFlow,
    CoverPrintSheet,
    CoverQuickEdit,
    TextPipe,
  ],
  templateUrl: './cover-inspector.html',
  styleUrl: './cover-inspector.scss',
})
export class CoverInspector {
  readonly cover = input.required<Cover>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Cover>>();

  protected readonly way = signal('');
}
