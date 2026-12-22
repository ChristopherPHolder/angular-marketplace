import {
  Component,
  booleanAttribute,
  computed,
  input,
  linkedSignal,
  model,
  output,
  signal,
} from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';

export interface TransferOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

/** Two lists: what there is, and what was chosen from it. */
@Component({
  selector: 'ds-transfer-list',
  templateUrl: './transfer-list.html',
  styleUrl: './transfer-list.scss',
})
export class TransferList implements FormValueControl<readonly string[]> {
  /** The values of the chosen options, in the order they were chosen. */
  readonly value = model<readonly string[]>([]);
  readonly options = input.required<readonly TransferOption[]>();
  readonly availableLabel = input.required<string>();
  readonly chosenLabel = input.required<string>();
  readonly addLabel = input.required<string>();
  readonly removeLabel = input.required<string>();
  /** Set it to get a field that filters both lists. */
  readonly searchLabel = input<string>();
  /** Shown in a list with nothing in it. */
  readonly emptyLabel = input<string>();
  /** How many can be chosen. */
  readonly maxLength = input<number>();
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  protected readonly search = signal('');
  /** Ticked, and moved by the next press of a button. */
  private readonly ticked = linkedSignal<
    readonly TransferOption[],
    ReadonlySet<string>
  >({
    source: this.options,
    computation: (options, before) =>
      new Set(
        options
          .map(({ value }) => value)
          .filter((value) => before?.value.has(value)),
      ),
  });

  private readonly chosen = computed(() =>
    this.value()
      .map((value) => this.options().find((option) => option.value === value))
      .filter((option) => option !== undefined),
  );
  private readonly available = computed(() =>
    this.options().filter(({ value }) => !this.value().includes(value)),
  );

  protected readonly lists = computed(() => [
    this.describe('available', this.availableLabel(), this.available()),
    this.describe('chosen', this.chosenLabel(), this.chosen()),
  ]);
  protected readonly canAdd = computed(() => {
    const count = this.valuesToMove(this.available()).length;
    const room = (this.maxLength() ?? Infinity) - this.value().length;
    return !this.disabled() && count > 0 && count <= room;
  });
  protected readonly canRemove = computed(
    () => !this.disabled() && this.valuesToMove(this.chosen()).length > 0,
  );

  protected toggle(value: string): void {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      if (!next.delete(value)) next.add(value);
      return next;
    });
  }

  protected toggleAll(options: readonly { value: string }[], on: boolean) {
    this.ticked.update((ticked) => {
      const next = new Set(ticked);
      for (const { value } of options) {
        if (on) next.add(value);
        else next.delete(value);
      }
      return next;
    });
  }

  protected add(): void {
    if (!this.canAdd()) return;
    const values = this.valuesToMove(this.available());
    this.value.update((chosen) => [...chosen, ...values]);
    this.finishMove();
  }

  protected remove(): void {
    if (!this.canRemove()) return;
    const values = new Set(this.valuesToMove(this.chosen()));
    this.value.update((chosen) => chosen.filter((value) => !values.has(value)));
    this.finishMove();
  }

  private finishMove(): void {
    this.ticked.set(new Set());
    this.touch.emit();
  }

  private valuesToMove(options: readonly TransferOption[]): string[] {
    return options
      .map(({ value }) => value)
      .filter((value) => this.ticked().has(value));
  }

  private describe(
    name: string,
    label: string,
    options: readonly TransferOption[],
  ) {
    const wanted = this.search().trim().toLowerCase();
    const shown = options
      .filter((option) => option.label.toLowerCase().includes(wanted))
      .map((option) => ({
        ...option,
        ticked: this.ticked().has(option.value),
      }));
    const usable = shown.filter((option) => !option.disabled);
    const count = usable.filter((option) => option.ticked).length;
    return {
      name,
      label,
      shown,
      usable,
      total: options.length,
      all: count > 0 && count === usable.length,
      some: count > 0 && count < usable.length,
    };
  }
}
