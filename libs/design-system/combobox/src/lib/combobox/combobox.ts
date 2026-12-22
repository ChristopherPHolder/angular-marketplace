import {
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  input,
  linkedSignal,
  model,
  output,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { FormValueControl } from '@angular/forms/signals';
import { matchesSearch, splitByMatch } from '@marketplace/toolkit/text';

export interface ComboboxOption {
  readonly value: string;
  readonly label: string;
  /** Shown under the label, and searched too. */
  readonly hint?: string;
  readonly disabled?: boolean;
}

/** A field that finds one of many options while someone types. */
@Component({
  selector: 'ds-combobox',
  templateUrl: './combobox.html',
  styleUrl: './combobox.scss',
})
export class Combobox implements FormValueControl<string> {
  /** The value of the chosen option, or empty. */
  readonly value = model('');
  readonly options = input.required<readonly ComboboxOption[]>();
  /** Shown in place of the options when none of them match. */
  readonly emptyLabel = input.required<string>();
  /** Names the button that takes the choice back. Without it there is none. */
  readonly clearLabel = input('');
  readonly placeholder = input('');
  /** Names the field where there is no `ds-form-field` around it. */
  readonly label = input('');
  /** The options are already the ones for `searched`, so show them all. */
  readonly remote = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });

  readonly name = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();
  /** What someone types, to load options for it. */
  readonly searched = output<string>();

  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');
  private readonly list = viewChild<ElementRef<HTMLElement>>('list');
  protected readonly listId = inject(UniqueIds).next('ds-combobox');

  private readonly chosenLabel = computed(
    () =>
      this.options().find((option) => option.value === this.value())?.label ??
      this.value(),
  );
  protected readonly text = linkedSignal(() => this.chosenLabel());
  protected readonly open = signal(false);
  /** Until someone types, all options are there to look through. */
  private readonly search = signal('');
  protected readonly matches = computed(() => {
    const search = this.search();
    return this.options()
      .filter(
        ({ label, hint = '' }) =>
          this.remote() || matchesSearch(`${label} ${hint}`, search),
      )
      .map((option) => ({
        ...option,
        parts: splitByMatch(option.label, search),
      }));
  });
  /** Which option Enter would choose. Focus itself stays in the field. */
  protected readonly active = linkedSignal(() => {
    const matches = this.matches();
    const chosen = matches.findIndex(({ value }) => value === this.value());
    return chosen >= 0
      ? chosen
      : this.search()
        ? this.step(matches, -1, 1)
        : -1;
  });

  constructor() {
    afterRenderEffect(() => {
      const list = this.list()?.nativeElement;
      // Above everything else, where nothing cuts it off.
      if (!list || typeof list.showPopover !== 'function') return;
      list.popover = 'manual';
      list.showPopover();
    });
    afterRenderEffect(() => {
      const option = this.list()?.nativeElement.querySelector(
        `[id="${this.listId}-${this.active()}"]`,
      );
      option?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected type(): void {
    const text = this.field().nativeElement.value;
    this.text.set(text);
    this.search.set(text);
    this.open.set(true);
    this.searched.emit(text);
  }

  protected press(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.open()) {
        const by = event.key === 'ArrowDown' ? 1 : -1;
        this.active.set(this.step(this.matches(), this.active(), by));
      } else {
        this.show();
      }
    } else if (event.key === 'Enter' && this.open()) {
      // So it doesn't send the form.
      event.preventDefault();
      this.choose(this.matches()[this.active()]);
    } else if (event.key === 'Escape' && this.open()) {
      // So a dialog around it stays open.
      event.preventDefault();
      this.close();
    }
  }

  protected show(): void {
    if (this.disabled() || this.open()) return;
    this.search.set('');
    this.open.set(true);
  }

  protected choose(option: ComboboxOption | undefined): void {
    if (!option || option.disabled) return;
    this.value.set(option.value);
    this.close();
  }

  protected clear(): void {
    this.value.set('');
    this.close();
    this.focus();
  }

  protected leave(): void {
    // Emptying the field is a choice, half a word isn't.
    if (this.open() && !this.text().trim()) this.value.set('');
    this.close();
    this.touch.emit();
  }

  private close(): void {
    this.open.set(false);
    this.search.set('');
    this.text.set(this.chosenLabel());
  }

  /** The next option that can be chosen. Goes round at both ends. */
  private step(
    options: readonly ComboboxOption[],
    from: number,
    by: 1 | -1,
  ): number {
    const { length } = options;
    let index = from < 0 && by < 0 ? length : from;
    for (let tried = 0; tried < length; tried++) {
      index = (index + by + length) % length;
      if (!options[index].disabled) return index;
    }
    return -1;
  }
}
