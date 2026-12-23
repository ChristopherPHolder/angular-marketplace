import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { LiveShow } from '@marketplace/entities/live-show/model';

import { LiveShowDetailPanel } from '../live-show-detail-panel/live-show-detail-panel';
import { LiveShowPrintSheet } from '../live-show-print-sheet/live-show-print-sheet';
import { LiveShowQuickEdit } from '../live-show-quick-edit/live-show-quick-edit';
import { LiveShowActivity } from '../live-show-activity/live-show-activity';
import { LiveShowFlow } from '../live-show-flow/live-show-flow';

/** More ways to look at one live show. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-live-show-inspector',
  imports: [
    LiveShowActivity,
    LiveShowDetailPanel,
    LiveShowFlow,
    LiveShowPrintSheet,
    LiveShowQuickEdit,
    TextPipe,
  ],
  templateUrl: './live-show-inspector.html',
  styleUrl: './live-show-inspector.scss',
})
export class LiveShowInspector {
  readonly liveShow = input.required<LiveShow>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<LiveShow>>();

  protected readonly way = signal('');
}
