import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Season } from '@marketplace/entities/season/model';

import { SeasonDetailPanel } from '../season-detail-panel/season-detail-panel';
import { SeasonPrintSheet } from '../season-print-sheet/season-print-sheet';
import { SeasonQuickEdit } from '../season-quick-edit/season-quick-edit';
import { SeasonActivity } from '../season-activity/season-activity';
import { SeasonFlow } from '../season-flow/season-flow';

/** More ways to look at one season ticket. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-season-inspector',
  imports: [
    SeasonActivity,
    SeasonDetailPanel,
    SeasonFlow,
    SeasonPrintSheet,
    SeasonQuickEdit,
    TextPipe,
  ],
  templateUrl: './season-inspector.html',
  styleUrl: './season-inspector.scss',
})
export class SeasonInspector {
  readonly season = input.required<Season>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Season>>();

  protected readonly way = signal('');
}
