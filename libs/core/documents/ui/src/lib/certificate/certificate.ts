import { Component, input } from '@angular/core';
import { CertificateDocument } from '@marketplace/core/documents/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentPage } from '../parts/document-page/document-page';

/** Something to frame, with a code to check that it is real. */
@Component({
  selector: 'core-certificate',
  imports: [DatePipe, DocumentBarcode, DocumentFacts, DocumentPage],
  template: `
    @let one = document();
    <core-document-page>
      <div class="frame">
        <h1>{{ one.title }}</h1>
        <p class="subject">{{ one.subject }}</p>
        <p>{{ one.statement }}</p>
        @if (one.facts; as facts) {
          <core-document-facts [facts]="facts" />
        }
        <p>
          <strong>{{ one.issuer }}</strong
          >, {{ one.date | date: 'long' }}
        </p>
        <core-document-barcode [code]="one.code" />
      </div>
    </core-document-page>
  `,
  styleUrl: './certificate.scss',
})
export class Certificate {
  readonly document = input.required<CertificateDocument>();
}
