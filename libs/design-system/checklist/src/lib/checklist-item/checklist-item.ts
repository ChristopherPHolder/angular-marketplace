import { Component, booleanAttribute, input } from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';

/** One thing to do. Its content says what, and may link to where it is done. */
@Component({
  selector: 'ds-checklist-item',
  imports: [Icon],
  template: `<ds-icon
      [name]="done() ? 'check' : 'warning'"
      [label]="done() ? doneLabel() : openLabel()"
    />
    <span><ng-content /></span>`,
  styleUrl: './checklist-item.scss',
  host: { role: 'listitem', '[class.done]': 'done()' },
})
export class ChecklistItem {
  readonly done = input(false, { transform: booleanAttribute });
  /** What the sign in front means, for people who can't see it. */
  readonly doneLabel = input('');
  readonly openLabel = input('');
}
