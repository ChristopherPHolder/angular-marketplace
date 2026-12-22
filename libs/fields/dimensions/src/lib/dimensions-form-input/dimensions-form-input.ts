import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { NumberInput } from '@marketplace/design-system/number-input';
import { Select, SelectOption } from '@marketplace/design-system/select';
import {
  DIMENSION_UNITS,
  Dimensions,
  dimensionUnit,
  readDimensions,
} from '../dimensions';

/** Dimensions in the sell form. */
@Component({
  selector: 'field-dimensions-form-input',
  imports: [NumberInput, Select, TextPipe],
  templateUrl: './dimensions-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(8.5em, 1fr));
      gap: calc(var(--space) * 3);
    }
    label,
    .side {
      display: grid;
      gap: var(--space);
      min-inline-size: 0;
      font-size: 0.875em;
    }
  `,
})
export class DimensionsFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Dimensions | undefined, unknown>(undefined, {
    transform: readDimensions,
  });
  readonly valueChange = output<Dimensions | undefined>();

  private readonly texts = inject(Texts);

  protected readonly sides = [
    { name: 'width', label: 'Width', optional: false },
    { name: 'height', label: 'Height', optional: false },
    { name: 'depth', label: 'Depth', optional: true },
  ] as const;
  protected readonly units: readonly SelectOption[] = DIMENSION_UNITS.map(
    (unit) => ({ value: unit, label: unit }),
  );

  protected readonly separator = computed(() =>
    this.texts.number(0.5).includes(',') ? ',' : '.',
  );
  /** The sides that are there so far. There is no value without width and height. */
  protected readonly draft = linkedSignal<
    Dimensions | undefined,
    Partial<Dimensions>
  >({
    source: this.value,
    computation: (value, previous) =>
      previous && !value && !readDimensions(previous.value)
        ? previous.value
        : (value ?? { unit: dimensionUnit(this.attribute().unit) }),
  });

  protected change(part: keyof Dimensions, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [part]: value }));
    this.valueChange.emit(readDimensions(this.draft()));
  }
}
