import { Component, computed, input } from '@angular/core';
import { codeOf } from '../colour';

/** A round piece of a colour. One nobody can paint has a line through it. */
@Component({
  selector: 'field-colour-dot',
  template: '',
  styles: `
    :host {
      display: inline-block;
      flex: none;
      inline-size: 1.25em;
      block-size: 1.25em;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      vertical-align: middle;
    }

    :host(.unknown) {
      background: linear-gradient(
        135deg,
        transparent 47%,
        var(--color-text-muted) 47% 53%,
        transparent 53%
      );
    }
  `,
  host: {
    'aria-hidden': 'true',
    '[class.unknown]': '!code()',
    '[style.background-color]': 'code()',
  },
})
export class ColourDot {
  readonly colour = input.required<string>();

  protected readonly code = computed(() => codeOf(this.colour()));
}
