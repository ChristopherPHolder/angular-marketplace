import { Component, input, signal } from '@angular/core';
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

/** Everything about one document beside a list, in groups that fold. */
@Component({
  selector: 'entity-document-detail-panel',
  imports: [DatePipe, DocumentTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-detail-panel.html',
  styleUrl: './document-detail-panel.scss',
})
export class DocumentDetailPanel {
  readonly document = input.required<Document>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly DOCUMENT_KIND_OPTIONS = DOCUMENT_KIND_OPTIONS;
  protected readonly DOCUMENT_VISIBILITY_OPTIONS = DOCUMENT_VISIBILITY_OPTIONS;
  protected readonly DOCUMENT_ABOUT_KIND_OPTIONS = DOCUMENT_ABOUT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.document().id);
    this.copied.set(true);
  }
}
