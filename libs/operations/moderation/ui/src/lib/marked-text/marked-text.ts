import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PolicyHint, markText } from '@marketplace/operations/moderation/util';

/** What a seller wrote, with everything marked that a rule found. */
@Component({
  selector: 'operations-marked-text',
  imports: [TextPipe],
  // Each part has an element, or the line breaks here would end up in the text.
  template: `@for (part of parts(); track $index) {
    @if (part.hint; as hint) {
      <mark
        [class.serious]="hint.isSerious"
        [title]="hint.label | text: hint.values"
        >{{ part.text }}</mark
      >
    } @else {
      <span>{{ part.text }}</span>
    }
  }`,
  styles: `
    :host {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
    mark {
      padding-inline: 0.15em;
      border-radius: calc(var(--radius) * 0.25);
      background: color-mix(in srgb, var(--color-warning) 25%, transparent);
      color: inherit;
    }
    mark.serious {
      background: color-mix(in srgb, var(--color-danger) 22%, transparent);
      box-shadow: inset 0 -2px var(--color-danger);
    }
  `,
})
export class MarkedText {
  readonly text = input.required<string>();
  /** Those about this text. The others have no place in it. */
  readonly hints = input.required<readonly PolicyHint[]>();

  protected readonly parts = computed(() =>
    markText(this.text(), this.hints()),
  );
}
