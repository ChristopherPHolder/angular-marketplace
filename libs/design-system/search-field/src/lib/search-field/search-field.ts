import {
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

/** A box to search with. Escape or the button empties it, Enter searches. */
@Component({
  selector: 'ds-search-field',
  templateUrl: './search-field.html',
  styleUrl: './search-field.scss',
})
export class SearchField implements FormValueControl<string> {
  readonly value = model('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  /** Forms pass this along, so that nothing looks wrong before it was used. */
  readonly touched = input(true, { transform: booleanAttribute });
  readonly name = input('');

  /** What it searches, for screen readers: "Search listings". */
  readonly label = input.required<string>();
  readonly clearLabel = input.required<string>();
  readonly placeholder = input('');
  /** The id for the input inside, for a `<label for>`. */
  readonly inputId = input<string>();
  /** The id of a text that explains more. */
  readonly describedBy = input<string>();
  readonly size = input<'medium' | 'large'>('medium');

  /** Somebody pressed Enter: the text to search for, without spaces around it. */
  readonly searched = output<string>();
  readonly touch = output<void>();

  protected readonly canClear = computed(
    () => this.value() !== '' && !this.disabled() && !this.readonly(),
  );
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected clear(): void {
    this.value.set('');
    this.focus();
  }

  protected clearOnEscape(event: Event): void {
    // With nothing to clear, Escape may close the dialog around it instead.
    if (!this.canClear()) return;
    event.preventDefault();
    event.stopPropagation();
    this.clear();
  }
}
