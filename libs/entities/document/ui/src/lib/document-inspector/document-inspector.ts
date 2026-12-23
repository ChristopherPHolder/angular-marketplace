import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Document } from '@marketplace/entities/document/model';

import { DocumentDetailPanel } from '../document-detail-panel/document-detail-panel';
import { DocumentPrintSheet } from '../document-print-sheet/document-print-sheet';
import { DocumentQuickEdit } from '../document-quick-edit/document-quick-edit';
import { DocumentActivity } from '../document-activity/document-activity';
import { DocumentFlow } from '../document-flow/document-flow';

/** More ways to look at one document. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-document-inspector',
  imports: [
    DocumentActivity,
    DocumentDetailPanel,
    DocumentFlow,
    DocumentPrintSheet,
    DocumentQuickEdit,
    TextPipe,
  ],
  templateUrl: './document-inspector.html',
  styleUrl: './document-inspector.scss',
})
export class DocumentInspector {
  readonly document = input.required<Document>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<Document>>();

  protected readonly way = signal('');
}
