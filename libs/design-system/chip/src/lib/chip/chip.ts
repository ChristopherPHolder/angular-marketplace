import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  Component,
  input,
  model,
  output,
} from '@angular/core';

/** A small choice or an active filter. */
@Component({
  selector: 'ds-chip',
  imports: [NgTemplateOutlet],
  templateUrl: './chip.html',
  styleUrl: './chip.scss',
  host: {
    '[class.selected]': 'selected()',
    '[class.disabled]': 'disabled()',
  },
})
export class Chip {
  /** Pressing it turns it on and off. Otherwise it only shows its content. */
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly selected = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Names the button that removes it, such as "Remove Red". Without it there is none. */
  readonly removeLabel = input('');
  /** The chip stays: whoever shows it takes it away. */
  readonly removed = output<void>();

  protected removeByKey(event: Event): void {
    if (!this.removeLabel() || this.disabled()) return;
    event.preventDefault();
    this.removed.emit();
  }
}
