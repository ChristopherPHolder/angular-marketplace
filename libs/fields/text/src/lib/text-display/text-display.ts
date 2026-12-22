import { Component, computed, input, signal } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { shorten } from '@marketplace/toolkit/text';
import { BriefPipe } from '../brief-pipe';
import { formatOf, paragraphsOf, readAs, readText } from '../text';

/** On the page of a listing. A very long text starts folded, so what is below it can be found. */
@Component({
  selector: 'field-text-display',
  imports: [BriefPipe, Button, TextPipe],
  templateUrl: './text-display.html',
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
    code {
      font-size: 1em;
      overflow-wrap: anywhere;
    }
  `,
})
export class TextDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly text = computed(() => readAs(this.value(), this.format()));
  protected readonly isOpen = signal(false);
  protected readonly isLong = computed(
    () => (this.text()?.length ?? 0) > FOLDED * 1.5,
  );
  protected readonly paragraphs = computed(() => {
    const text = this.text() ?? '';
    return paragraphsOf(
      this.isLong() && !this.isOpen() ? shorten(text, FOLDED) : text,
    );
  });
}

/** How many characters are there before "Read more". */
const FOLDED = 400;
