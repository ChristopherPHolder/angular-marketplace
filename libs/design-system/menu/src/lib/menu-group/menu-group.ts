import { Component, input, inject } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** Items that belong together, under a small heading. */
@Component({
  selector: 'ds-menu-group',
  template: `
    <span class="label" role="presentation" [id]="labelId">{{ label() }}</span>
    <ng-content />
  `,
  styleUrl: './menu-group.scss',
  host: { role: 'group', '[attr.aria-labelledby]': 'labelId' },
})
export class MenuGroup {
  readonly label = input.required<string>();

  protected readonly labelId = inject(UniqueIds).next('ds-menu-group');
}
