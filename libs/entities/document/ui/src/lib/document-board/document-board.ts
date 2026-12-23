import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DocumentTitlePipe } from '../document-title-pipe';

/** Documents in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-document-board',
  imports: [DocumentTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-board.html',
  styleUrl: './document-board.scss',
})
export class DocumentBoard {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    DOCUMENT_STATUSES.map((status) => {
      const all = this.documents().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    }),
  );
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
}
