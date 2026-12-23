import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_STATUSES,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';

/** How many documents there are of each kind and what they add up to. */
@Component({
  selector: 'entity-document-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-breakdown.html',
  styleUrl: './document-breakdown.scss',
})
export class DocumentBreakdown {
  readonly documents = input.required<readonly Document[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<
    'status' | 'kind' | 'visibility' | 'aboutKind'
  >('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? DOCUMENT_STATUSES
        : by === 'kind'
          ? DOCUMENT_KIND_OPTIONS
          : by === 'visibility'
            ? DOCUMENT_VISIBILITY_OPTIONS
            : DOCUMENT_ABOUT_KIND_OPTIONS;
    const all = this.documents();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () => this.documents().find((one) => one.amount)?.amount?.currency ?? 'EUR',
  );
}
