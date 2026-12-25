import { Component, computed, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { toggleItem } from '@marketplace/toolkit/collections';

/** Words to filter by. Without a list of them people type one. */
@Component({
  selector: 'field-choices',
  imports: [Button, Checkbox, Input, TextPipe],
  templateUrl: './choices.html',
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
    ds-checkbox,
    button {
      justify-self: start;
    }
  `,
})
export class Choices {
  readonly label = input.required<string>();
  readonly options = input<readonly string[]>();
  readonly value = input.required<readonly string[]>();
  /** What to type. Without it, nobody can. */
  readonly placeholder = input('');
  /** How many are there without asking for more. */
  readonly few = input(Infinity);
  /** For words that are codes. */
  readonly write = input((option: string) => option);
  readonly chosen = output<readonly string[] | undefined>();

  protected readonly showAll = signal(false);
  /** What is chosen stays in sight, wherever it is in the list. */
  protected readonly shown = computed(() =>
    (this.options() ?? []).filter(
      (option, index) =>
        this.showAll() || index < this.few() || this.value().includes(option),
    ),
  );
  protected readonly hidden = computed(
    () => (this.options()?.length ?? 0) - this.shown().length,
  );

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.chosen.emit(chosen.length ? chosen : undefined);
  }

  protected search(typed: string): void {
    this.chosen.emit(typed.trim() ? [typed.trim()] : undefined);
  }
}
