import { Component, input } from '@angular/core';

let nextId = 0;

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

  protected readonly labelId = `ds-menu-group-${nextId++}`;
}
