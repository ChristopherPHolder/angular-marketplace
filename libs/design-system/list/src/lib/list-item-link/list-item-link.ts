import { Component } from '@angular/core';

/** Makes the whole row of a list react to this link or button. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- has to be on the link or button people really press
  selector: 'a[dsListItemLink], button[dsListItemLink]',
  template: `<ng-content />`,
  styleUrl: './list-item-link.scss',
  host: { class: 'ds-list-item-link' },
})
export class ListItemLink {}
