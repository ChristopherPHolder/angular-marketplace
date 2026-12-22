import { Component, computed, input } from '@angular/core';
import {
  PricedDocument,
  amountOf,
  totalsOf,
} from '@marketplace/core/documents/util';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

/** What was sold, with tax and the total under it. */
@Component({
  selector: 'core-document-lines',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './document-lines.html',
  styleUrls: ['./document-table.scss', './document-lines.scss'],
})
export class DocumentLines {
  readonly document = input.required<PricedDocument>();

  protected readonly lines = computed(() =>
    this.document().lines.map((line) => ({ ...line, amount: amountOf(line) })),
  );
  protected readonly totals = computed(() => totalsOf(this.document()));
}
