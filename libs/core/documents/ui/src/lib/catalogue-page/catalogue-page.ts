import { Component, input } from '@angular/core';
import { CataloguePageDocument } from '@marketplace/core/documents/util';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { DocumentPage } from '../parts/document-page/document-page';

/** One of many pages with things to choose from, as auctions and shops print them. */
@Component({
  selector: 'core-catalogue-page',
  imports: [DocumentPage, MoneyPipe],
  template: `
    @let one = document();
    <core-document-page>
      <h1>{{ one.title }}</h1>
      <ul>
        @for (item of one.items; track item.number) {
          <li>
            @if (item.picture; as picture) {
              <img [src]="picture.src" [alt]="picture.alt" />
            }
            <small>{{ item.number }}</small>
            <strong>{{ item.title }}</strong>
            @if (item.details) {
              <span>{{ item.details }}</span>
            }
            @if (item.price; as price) {
              <b>{{ price | money }}</b>
            }
          </li>
        }
      </ul>
      @if (one.page) {
        <p>{{ one.page }}</p>
      }
    </core-document-page>
  `,
  styleUrl: './catalogue-page.scss',
})
export class CataloguePage {
  readonly document = input.required<CataloguePageDocument>();
}
