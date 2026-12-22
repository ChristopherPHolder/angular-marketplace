import { Component, computed, inject, input } from '@angular/core';
import {
  StatementDocument,
  balancesOf,
} from '@marketplace/core/documents/util';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentHead } from '../parts/document-head';
import { DocumentPage } from '../parts/document-page/document-page';

/** What came in and went out within a period. */
@Component({
  selector: 'core-statement',
  imports: [DatePipe, DocumentHead, DocumentPage, MoneyPipe, TextPipe],
  templateUrl: './statement.html',
  styleUrl: '../parts/document-table.scss',
})
export class Statement {
  readonly document = input.required<StatementDocument>();
  private readonly texts = inject(Texts);
  protected readonly entries = computed(() => balancesOf(this.document()));
  protected readonly closing = computed(
    () => this.entries().at(-1)?.balance ?? this.document().opening,
  );
  protected readonly period = computed(() => {
    const { from, to } = this.document();
    return [
      {
        label: 'Period',
        value: `${this.texts.date(from)} – ${this.texts.date(to)}`,
      },
    ];
  });
}
