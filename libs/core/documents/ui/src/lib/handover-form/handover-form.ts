import { Component, input } from '@angular/core';
import { HandoverFormDocument } from '@marketplace/core/documents/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentHead } from '../parts/document-head';
import { DocumentItems } from '../parts/document-items';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentSignatures } from '../parts/document-signatures';

/** Who gave what to whom, and how it looked at that moment. */
@Component({
  selector: 'core-handover-form',
  imports: [
    DocumentFacts,
    DocumentHead,
    DocumentItems,
    DocumentPage,
    DocumentSignatures,
    TextPipe,
  ],
  template: `
    @let one = document();
    <core-document-page>
      <core-document-head
        name="Handover"
        sellerRole="Given by"
        customerRole="Received by"
        [document]="one"
      />
      <p>
        <strong>{{ one.subject }}</strong>
      </p>
      <core-document-items [items]="one.items" />
      @if (one.readings; as readings) {
        <h2>{{ 'Readings' | text }}</h2>
        <core-document-facts [facts]="readings" />
      }
      <h2>{{ 'Damage' | text }}</h2>
      <ul>
        @for (mark of one.damage; track $index) {
          <li>{{ mark }}</li>
        } @empty {
          <li>{{ 'Nothing was found' | text }}</li>
        }
      </ul>
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
      <core-document-signatures [roles]="one.signatures" />
    </core-document-page>
  `,
  styleUrl: '../parts/document-text.scss',
})
export class HandoverForm {
  readonly document = input.required<HandoverFormDocument>();
}
