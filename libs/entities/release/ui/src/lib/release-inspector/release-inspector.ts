import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Release } from '@marketplace/entities/release/model';

import { ReleaseDetailPanel } from '../release-detail-panel/release-detail-panel';
import { ReleasePrintSheet } from '../release-print-sheet/release-print-sheet';
import { ReleaseQuickEdit } from '../release-quick-edit/release-quick-edit';
import { ReleaseActivity } from '../release-activity/release-activity';
import { ReleaseFlow } from '../release-flow/release-flow';

/** More ways to look at one release. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-release-inspector',
  imports: [
    ReleaseActivity,
    ReleaseDetailPanel,
    ReleaseFlow,
    ReleasePrintSheet,
    ReleaseQuickEdit,
    TextPipe,
  ],
  templateUrl: './release-inspector.html',
  styleUrl: './release-inspector.scss',
})
export class ReleaseInspector {
  readonly release = input.required<Release>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Release>>();

  protected readonly way = signal('');
}
