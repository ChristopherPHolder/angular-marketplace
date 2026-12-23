import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DocumentTitlePipe } from '../document-title-pipe';

/** Documents in the order of valid from, month by month. */
@Component({
  selector: 'entity-document-timeline',
  imports: [
    DatePipe,
    DocumentTitlePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './document-timeline.html',
  styleUrl: './document-timeline.scss',
})
export class DocumentTimeline {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.documents()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Document[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly DOCUMENT_KIND_OPTIONS = DOCUMENT_KIND_OPTIONS;
  protected readonly DOCUMENT_VISIBILITY_OPTIONS = DOCUMENT_VISIBILITY_OPTIONS;
}
