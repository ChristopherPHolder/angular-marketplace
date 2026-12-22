import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Listing } from '@marketplace/entities/listing/model';

/** The pictures: the first one large, the others below it. */
@Component({
  selector: 'listing-condition-report-page-media',
  imports: [Image],
  template: `<ul>
    @for (picture of listing().pictures; track $index) {
      <li>
        <ds-image
          ratio="4 / 3"
          [priority]="$first"
          [src]="picture.src"
          [alt]="picture.alt"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: calc(var(--space) * 2);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li:first-child {
      grid-column: 1 / -1;
    }
    ds-image {
      display: block;
      overflow: clip;
      border-radius: var(--radius);
    }
  `,
})
export class ConditionReportPageMedia {
  readonly listing = input.required<Listing>();
}
