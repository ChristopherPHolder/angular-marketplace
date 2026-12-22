import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  model,
  output,
  viewChild,
  inject,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import type { FormValueControl } from '@angular/forms/signals';

const SEPARATORS = /[,;\n\t]/;

/** A list of short words someone types: Enter or a comma adds one, Backspace takes it back. */
@Component({
  selector: 'ds-tag-input',
  templateUrl: './tag-input.html',
  styleUrl: './tag-input.scss',
})
export class TagInput implements FormValueControl<readonly string[]> {
  readonly value = model<readonly string[]>([]);
  readonly label = input.required<string>();
  /** Read out in front of the tag its button removes, such as `Remove`. */
  readonly removeLabel = input.required<string>();
  readonly placeholder = input('');
  readonly suggestions = input<readonly string[]>([]);
  /** How many tags there can be. */
  readonly maxLength = input<number>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  protected readonly listId = inject(UniqueIds).next('ds-tag-input');
  protected readonly full = computed(
    () => this.value().length >= (this.maxLength() ?? Infinity),
  );
  protected readonly fixed = computed(() => this.disabled() || this.readonly());
  protected readonly unusedSuggestions = computed(() =>
    this.suggestions().filter((suggestion) => !this.has(suggestion)),
  );

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected onKey(event: KeyboardEvent): void {
    const field = this.field().nativeElement;
    // Enter also confirms what an input method suggests, which isn't a tag yet.
    if (event.isComposing) return;
    if (event.key === 'Enter' && field.value.trim()) {
      event.preventDefault();
      this.addTyped();
    } else if (event.key === 'Backspace' && !field.value && !this.fixed()) {
      this.value.update((tags) => tags.slice(0, -1));
    }
  }

  protected onInput(event: Event): void {
    const field = this.field().nativeElement;
    // A picked suggestion arrives as a replacement, not as typing.
    const picked =
      (event as InputEvent).inputType === 'insertReplacementText' &&
      this.suggestions().includes(field.value);
    if (picked || SEPARATORS.test(field.value)) this.addTyped();
  }

  protected onPaste(event: ClipboardEvent): void {
    const text = event.clipboardData?.getData('text') ?? '';
    if (!SEPARATORS.test(text)) return;
    // A single-line field would drop the line breaks between the words.
    event.preventDefault();
    this.add(text);
  }

  protected onBlur(): void {
    this.addTyped();
    this.touch.emit();
  }

  protected remove(tag: string): void {
    this.value.update((tags) => tags.filter((other) => other !== tag));
    this.focus();
  }

  private addTyped(): void {
    const field = this.field().nativeElement;
    this.add(field.value);
    field.value = '';
  }

  private add(text: string): void {
    for (const word of text.split(SEPARATORS)) {
      const tag = word.trim().replace(/\s+/g, ' ');
      if (!tag || this.full() || this.has(tag)) continue;
      this.value.update((tags) => [...tags, tag]);
    }
  }

  private has(tag: string): boolean {
    const wanted = tag.toLowerCase();
    return this.value().some((other) => other.toLowerCase() === wanted);
  }
}
