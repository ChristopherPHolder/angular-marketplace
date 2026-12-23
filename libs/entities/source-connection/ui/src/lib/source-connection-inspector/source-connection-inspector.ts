import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { SourceConnection } from '@marketplace/entities/source-connection/model';

import { SourceConnectionDetailPanel } from '../source-connection-detail-panel/source-connection-detail-panel';
import { SourceConnectionPrintSheet } from '../source-connection-print-sheet/source-connection-print-sheet';
import { SourceConnectionQuickEdit } from '../source-connection-quick-edit/source-connection-quick-edit';
import { SourceConnectionActivity } from '../source-connection-activity/source-connection-activity';
import { SourceConnectionFlow } from '../source-connection-flow/source-connection-flow';

/** More ways to look at one connected source. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-source-connection-inspector',
  imports: [
    SourceConnectionActivity,
    SourceConnectionDetailPanel,
    SourceConnectionFlow,
    SourceConnectionPrintSheet,
    SourceConnectionQuickEdit,
    TextPipe,
  ],
  templateUrl: './source-connection-inspector.html',
  styleUrl: './source-connection-inspector.scss',
})
export class SourceConnectionInspector {
  readonly sourceConnection = input.required<SourceConnection>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<SourceConnection>>();

  protected readonly way = signal('');
}
