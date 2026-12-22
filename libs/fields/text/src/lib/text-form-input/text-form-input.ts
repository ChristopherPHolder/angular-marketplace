import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Textarea, TextareaCount } from '@marketplace/design-system/textarea';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { formatOf, readAs, readText } from '../text';

/** Text in the sell form. */
@Component({
  selector: 'field-text-form-input',
  imports: [Input, TextPipe, Textarea, TextareaCount],
  templateUrl: './text-form-input.html',
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
    .code {
      font-family: monospace;
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    p[role='alert'] {
      color: var(--color-danger);
      font-size: 1em;
    }
  `,
})
export class TextFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readText,
  });
  readonly valueChange = output<string | undefined>();

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
  protected readonly listId = inject(UniqueIds).next('field-text');
  /** Keeps the space at the end, or nobody could type a second word. */
  protected readonly typed = linkedSignal<string | undefined, string>({
    source: this.value,
    computation: (value, previous) =>
      previous && readAs(previous.value, this.format()) === value
        ? previous.value
        : (value ?? ''),
  });
  protected readonly left = signal(false);
  protected readonly isWrong = computed(
    () =>
      this.left() &&
      this.typed().trim() !== '' &&
      readAs(this.typed(), this.format()) === undefined,
  );

  protected type(text: string): void {
    this.left.set(false);
    this.typed.set(text);
    this.valueChange.emit(readAs(text, this.format()));
  }
}
