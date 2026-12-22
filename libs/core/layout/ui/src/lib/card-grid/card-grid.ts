import { Component, booleanAttribute, input } from '@angular/core';

/**
 * Cards beside each other, as many as fit. What goes in are the `<li>`:
 *
 * ```html
 * <core-card-grid small>
 *   @for (listing of listings(); track listing.id) {
 *     <li><entity-listing-minimal-card [listing]="listing" /></li>
 *   }
 * </core-card-grid>
 * ```
 */
@Component({
  selector: 'core-card-grid',
  template: `<ul
    [class.small]="small()"
    [class.row]="row()"
    [style.--row]="row()"
  >
    <ng-content />
  </ul>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    /* Two beside each other on the smallest phone. */
    .small {
      grid-template-columns: repeat(
        auto-fill,
        minmax(min(calc(50% - var(--space) * 1.5), 13rem), 1fr)
      );
      gap: calc(var(--space) * 6) calc(var(--space) * 3);
    }
    @container (width >= 48rem) {
      .row {
        grid-template-columns: repeat(var(--row), minmax(0, 1fr));
      }
    }
  `,
})
export class CardGrid {
  /** For cards with little on them, such as a picture, a name and a price. */
  readonly small = input(false, { transform: booleanAttribute });
  /** How many there are when a wide page should have all of them in one row. */
  readonly row = input<number>();
}
