import {
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { FormValueControl } from '@angular/forms/signals';
import { parseHex, readableTextOn, toHex } from '@marketplace/toolkit/colors';

export interface ColorSwatch {
  /** Such as `#00aaff`. */
  readonly color: string;
  readonly label: string;
}

/** One of a few given colors, or any other from the browser's own picker. */
@Component({
  selector: 'ds-color-picker',
  templateUrl: './color-picker.html',
  styleUrl: './color-picker.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label() || null',
    '(focusout)': 'leave($event)',
  },
})
export class ColorPicker implements FormValueControl<string> {
  /** Always like `#00aaff`, or empty when nothing is chosen yet. */
  readonly value = model('');
  readonly swatches = input<readonly ColorSwatch[]>([]);
  /** Names the whole where there is no `ds-form-field` around it. */
  readonly label = input('');
  /** Names the button with the browser's picker. Without it, only the swatches count. */
  readonly customLabel = input('');
  /** Names the field for the code of a color. Without it there is no such field. */
  readonly codeLabel = input('');

  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly touch = output<void>();

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly groupName = inject(UniqueIds).next('ds-color-picker');
  protected readonly choices = computed(() =>
    this.swatches().map(({ color, label }) => {
      const hex = normalize(color) ?? color;
      return { hex, label, mark: normalize(color) && readableTextOn(hex) };
    }),
  );
  protected readonly isCustom = computed(
    () =>
      this.value() !== '' &&
      !this.choices().some(({ hex }) => hex === this.value()),
  );
  /** What is in the field, also when it isn't a color. */
  protected readonly code = linkedSignal(() => this.value());
  protected readonly wrong = computed(
    () => this.invalid() || (this.code() !== '' && !normalize(this.code())),
  );

  focus(options?: FocusOptions): void {
    this.host
      .querySelector<HTMLInputElement>('input:checked, input')
      ?.focus(options);
  }

  protected use(text: string): void {
    const hex = normalize(text);
    if (hex) this.value.set(hex);
    this.code.set(hex ?? text);
  }

  protected useFrom(event: Event): void {
    this.use((event.target as HTMLInputElement).value);
  }

  protected leave(event: FocusEvent): void {
    if (!this.host.contains(event.relatedTarget as Node)) this.touch.emit();
  }
}

/** Transparent colors lose their transparency: what is under them isn't known. */
function normalize(text: string): string | undefined {
  const color = parseHex(text);
  return color && toHex({ ...color, alpha: 1 });
}
