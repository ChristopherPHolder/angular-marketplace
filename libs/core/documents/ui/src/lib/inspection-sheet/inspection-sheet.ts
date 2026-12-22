import { Component, input } from '@angular/core';
import {
  InspectionResult,
  InspectionSheetDocument,
} from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DocumentHead } from '../parts/document-head';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentSignatures } from '../parts/document-signatures';

/** Filled in on a phone or by hand: what is not known yet stays empty. */
@Component({
  selector: 'core-inspection-sheet',
  imports: [DocumentHead, DocumentPage, DocumentSignatures, TextPipe],
  templateUrl: './inspection-sheet.html',
  styleUrls: ['../parts/document-table.scss', './inspection-sheet.scss'],
})
export class InspectionSheet {
  readonly document = input.required<InspectionSheetDocument>();

  protected readonly results: readonly {
    value: InspectionResult;
    name: string;
  }[] = [
    { value: 'good', name: 'Good' },
    { value: 'worn', name: 'Worn' },
    { value: 'broken', name: 'Broken' },
  ];
}
