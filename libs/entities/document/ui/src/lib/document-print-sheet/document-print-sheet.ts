import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';

import { DocumentLabel } from '../document-label/document-label';
import { DocumentTitlePipe } from '../document-title-pipe';

/** One document on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-document-print-sheet',
  imports: [
    DatePipe,
    DocumentLabel,
    DocumentTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './document-print-sheet.html',
  styleUrl: './document-print-sheet.scss',
})
export class DocumentPrintSheet {
  readonly document = input.required<Document>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly DOCUMENT_KIND_OPTIONS = DOCUMENT_KIND_OPTIONS;
  protected readonly DOCUMENT_VISIBILITY_OPTIONS = DOCUMENT_VISIBILITY_OPTIONS;
  protected readonly DOCUMENT_ABOUT_KIND_OPTIONS = DOCUMENT_ABOUT_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
