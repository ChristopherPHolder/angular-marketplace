import { Component, input } from '@angular/core';
import { ToolbarItem } from '../toolbar-item/toolbar-item';

/** A quiet button for a toolbar, with an icon, a short text or both. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real <button> comes with keyboard and form behavior
  selector: 'button[dsToolbarButton]',
  template: '<ng-content />',
  styleUrl: './toolbar-button.scss',
  hostDirectives: [{ directive: ToolbarItem, inputs: ['disabled'] }],
  host: { type: 'button', '[attr.aria-pressed]': 'pressed()' },
})
export class ToolbarButton {
  /** Set it for something that is on or off, such as bold text. */
  readonly pressed = input<boolean>();
}
