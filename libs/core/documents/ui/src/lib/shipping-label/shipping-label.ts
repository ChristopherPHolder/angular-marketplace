import { Component, input } from '@angular/core';
import { ShippingLabelDocument } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentPartyView } from '../parts/document-party';

/** For the outside of a parcel: 10 by 15 centimeters, as label printers want it. */
@Component({
  selector: 'core-shipping-label',
  imports: [DocumentBarcode, DocumentPage, DocumentPartyView, TextPipe],
  template: `
    @let one = document();
    <core-document-page paper="label">
      <p class="service">{{ one.service }}</p>
      <core-document-party
        class="sender"
        heading="Sender"
        [party]="one.sender"
      />
      <core-document-party
        class="receiver"
        heading="To"
        [party]="one.receiver"
      />
      <p class="bottom">
        <span>{{ one.weight }}</span>
        @if (one.parcel; as parcel) {
          <span>{{
            'Parcel {number} of {count}'
              | text: { number: parcel.number, count: parcel.count }
          }}</span>
        }
      </p>
      <core-document-barcode [code]="one.trackingCode" />
    </core-document-page>
  `,
  styleUrl: './shipping-label.scss',
})
export class ShippingLabel {
  readonly document = input.required<ShippingLabelDocument>();
}
