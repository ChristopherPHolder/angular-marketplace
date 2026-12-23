import { Component, input } from '@angular/core';
import type { Shortcut } from '../shortcuts/shortcuts';

/** Keys whose name in the browser says little to people. */
const WRITTEN: Readonly<Record<string, string>> = {
  arrowdown: '↓',
  arrowup: '↑',
  arrowleft: '←',
  arrowright: '→',
  escape: 'Esc',
  ' ': 'Space',
};

/** Which key does what. Its content can be a switch for all of them. */
@Component({
  selector: 'ds-shortcut-list',
  template: `<dl [attr.aria-label]="label()">
      @for (shortcut of shortcuts(); track shortcut.key) {
        <div>
          <dt>
            <kbd>{{ write(shortcut.key) }}</kbd>
          </dt>
          <dd>{{ shortcut.label }}</dd>
        </div>
      }
    </dl>
    <ng-content />`,
  styleUrl: './shortcut-list.scss',
})
export class ShortcutList {
  readonly shortcuts =
    input.required<readonly Pick<Shortcut, 'key' | 'label'>[]>();
  readonly label = input.required<string>();

  protected write(key: string): string {
    return WRITTEN[key.toLowerCase()] ?? key.toUpperCase();
  }
}
