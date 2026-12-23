import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Guide } from '@marketplace/entities/guide/model';

import { GuideDetailPanel } from '../guide-detail-panel/guide-detail-panel';
import { GuidePrintSheet } from '../guide-print-sheet/guide-print-sheet';
import { GuideQuickEdit } from '../guide-quick-edit/guide-quick-edit';
import { GuideActivity } from '../guide-activity/guide-activity';
import { GuideFlow } from '../guide-flow/guide-flow';

/** More ways to look at one guide. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-guide-inspector',
  imports: [
    GuideActivity,
    GuideDetailPanel,
    GuideFlow,
    GuidePrintSheet,
    GuideQuickEdit,
    TextPipe,
  ],
  templateUrl: './guide-inspector.html',
  styleUrl: './guide-inspector.scss',
})
export class GuideInspector {
  readonly guide = input.required<Guide>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Guide>>();

  protected readonly way = signal('');
}
