import { Component, input } from '@angular/core';
import { WindowPosterDocument } from '@marketplace/core/documents/util';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { DocumentBarcode } from '../parts/document-barcode';
import { DocumentFacts } from '../parts/document-facts';
import { DocumentPage } from '../parts/document-page/document-page';
import { DocumentPartyView } from '../parts/document-party';

/** Read through a window, so everything on it is large. */
@Component({
  selector: 'core-window-poster',
  imports: [
    DocumentBarcode,
    DocumentFacts,
    DocumentPage,
    DocumentPartyView,
    MoneyPipe,
  ],
  template: `
    @let one = document();
    <core-document-page>
      @if (one.picture; as picture) {
        <img [src]="picture.src" [alt]="picture.alt" />
      }
      <header>
        <h1>{{ one.title }}</h1>
        @if (one.place) {
          <p>{{ one.place }}</p>
        }
      </header>
      <p class="price">{{ one.price | money }}</p>
      <core-document-facts class="facts" [facts]="one.facts" />
      @if (one.text) {
        <p>{{ one.text }}</p>
      }
      <footer>
        <core-document-party [party]="one.seller" />
        @if (one.code; as code) {
          <core-document-barcode [code]="code" />
        }
      </footer>
    </core-document-page>
  `,
  styleUrl: './window-poster.scss',
})
export class WindowPoster {
  readonly document = input.required<WindowPosterDocument>();
}
