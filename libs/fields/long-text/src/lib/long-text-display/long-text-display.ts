import { Component, computed, input, signal } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { shorten } from '@marketplace/toolkit/text';
import { paragraphsOf, readLongText } from '../long-text';

/** On the page of a listing. A very long text starts folded, so what is below it can be found. */
@Component({
  selector: 'field-long-text-display',
  imports: [Button, TextPipe],
  template: `
    @for (paragraph of paragraphs(); track $index) {
      <p>{{ paragraph }}</p>
    }
    @if (isLong()) {
      <button
        dsButton
        type="button"
        variant="ghost"
        [attr.aria-expanded]="isOpen()"
        (click)="isOpen.set(!isOpen())"
      >
        {{ (isOpen() ? 'Show less' : 'Read more') | text }}
      </button>
    }
  `,
  styles: `
    :host {
      display: block;
      max-inline-size: 65ch;
    }
    p {
      margin: 0 0 calc(var(--space) * 3);
      white-space: pre-line;
      overflow-wrap: anywhere;
    }
  `,
})
export class LongTextDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readLongText,
  });

  protected readonly isOpen = signal(false);
  protected readonly isLong = computed(
    () => (this.value()?.length ?? 0) > FOLDED * 1.5,
  );
  protected readonly paragraphs = computed(() => {
    const text = this.value();
    if (!text) return [];
    return paragraphsOf(
      this.isLong() && !this.isOpen() ? shorten(text, FOLDED) : text,
    );
  });
}

/** How many characters are there before "Read more". */
const FOLDED = 400;
