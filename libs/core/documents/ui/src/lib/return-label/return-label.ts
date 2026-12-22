import { Component, computed, inject, input } from '@angular/core';
import { ReturnLabelDocument } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentPage } from '../parts/document-page/document-page';
import { ShippingLabel } from '../shipping-label/shipping-label';

/** A shipping label the other way around, and a slip to put into the parcel. */
@Component({
  selector: 'core-return-label',
  imports: [DocumentFacts, DocumentPage, ShippingLabel, TextPipe],
  template: `
    <core-shipping-label [document]="document()" />
    <core-document-page paper="label">
      <h1>{{ 'Return' | text }}</h1>
      <p>{{ 'Put this page into the parcel.' | text }}</p>
      <core-document-facts [facts]="facts()" />
    </core-document-page>
  `,
  styleUrl: './return-label.scss',
})
export class ReturnLabel {
  readonly document = input.required<ReturnLabelDocument>();

  private readonly texts = inject(Texts);
  protected readonly facts = computed(() => {
    const { order, sendBefore, reason } = this.document();
    return [
      { label: 'Order', value: order },
      { label: 'Send before', value: this.texts.date(sendBefore) },
      ...(reason ? [{ label: 'Reason', value: reason }] : []),
    ];
  });
}
