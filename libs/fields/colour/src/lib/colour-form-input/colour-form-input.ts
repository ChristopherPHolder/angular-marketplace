import { Component, computed, inject, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Chip } from '@marketplace/design-system/chip';
import {
  ColorPicker,
  ColorSwatch,
} from '@marketplace/design-system/color-picker';
import { COLOUR_NAMES, codeOf, nameOf, readColour } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour in the sell form. */
@Component({
  selector: 'field-colour-form-input',
  imports: [Chip, ColorPicker, ColourDot, TextPipe],
  template: `
    @for (colour of value(); track colour) {
      <ds-chip
        [removeLabel]="'Remove {colour}' | text: { colour: (colour | text) }"
        (removed)="remove(colour)"
      >
        <field-colour-dot [colour]="colour" /> {{ colour | text }}
      </ds-chip>
    }
    <!-- It is for adding, so it never keeps a colour itself. -->
    <ds-color-picker
      value=""
      [label]="attribute().label | text"
      [swatches]="swatches()"
      [customLabel]="attribute().options ? '' : ('Another colour' | text)"
      (valueChange)="add($event)"
    />
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    ds-color-picker {
      flex-basis: 100%;
    }
  `,
})
export class ColourFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readColour,
  });
  readonly valueChange = output<readonly string[] | undefined>();

  private readonly texts = inject(Texts);

  protected readonly swatches = computed<ColorSwatch[]>(() =>
    (this.attribute().options ?? COLOUR_NAMES).flatMap((colour) => {
      const color = codeOf(colour);
      return color && !this.value()?.includes(colour)
        ? [{ color, label: this.texts.text(colour) }]
        : [];
    }),
  );

  protected add(code: string): void {
    const name = this.attribute().options?.find(
      (option) => codeOf(option) === code,
    );
    const colours = this.value() ?? [];
    this.valueChange.emit([...new Set([...colours, name ?? nameOf(code)])]);
  }

  protected remove(colour: string): void {
    const others = this.value()?.filter((one) => one !== colour);
    this.valueChange.emit(others?.length ? others : undefined);
  }
}
