import { Component, computed, input } from '@angular/core';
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

import { DocumentTitlePipe } from '../document-title-pipe';

/** All documents as one table for paper, with sums below. */
@Component({
  selector: 'entity-document-list-sheet',
  imports: [DatePipe, DocumentTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-list-sheet.html',
  styleUrl: './document-list-sheet.scss',
})
export class DocumentListSheet {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.documents();
    return {
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      version: all.reduce((total, one) => total + (one.version ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.documents().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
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
