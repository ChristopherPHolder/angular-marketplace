import { Component, input } from '@angular/core';
import { ContractDocument } from '@marketplace/core/documents/util';
import { DocumentHead } from '../parts/document-head';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentSignatures } from '../parts/document-signatures';

/** An agreement in numbered clauses, to sign at the end. */
@Component({
  selector: 'core-contract',
  imports: [DocumentHead, DocumentPage, DocumentSignatures],
  template: `
    @let one = document();
    <core-document-page>
      <core-document-head
        sellerRole="Between"
        customerRole="And"
        [name]="one.title"
        [document]="one"
      />
      <ol>
        @for (clause of one.clauses; track $index) {
          <li>
            <h2>{{ clause.title }}</h2>
            <p>{{ clause.text }}</p>
          </li>
        }
      </ol>
      @if (one.note) {
        <p>{{ one.note }}</p>
      }
      <core-document-signatures
        [roles]="one.signatures"
        [signed]="one.signed ?? []"
      />
    </core-document-page>
  `,
  styleUrl: './contract.scss',
})
export class Contract {
  readonly document = input.required<ContractDocument>();
}
