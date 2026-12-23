import { Component, computed, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { STANDARD_COLORS, Theme } from '@marketplace/core/theming/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { COLOR_LABELS } from '@marketplace/studio/themes/ui';
import {
  asSeenWith,
  colorDistance,
  ColorVision,
} from '@marketplace/toolkit/colors';

const KINDS: readonly { value: ColorVision; label: string }[] = [
  { value: 'deuteranopia', label: 'doesn’t see green (6 of 100 men)' },
  { value: 'protanopia', label: 'doesn’t see red (2 of 100 men)' },
  { value: 'tritanopia', label: 'doesn’t see blue (very few people)' },
];
/** Those that mean something by themselves. */
const TELLING = [
  'color-primary',
  'color-success',
  'color-warning',
  'color-danger',
] as const;
/** Nearer than that, people take one for the other. */
const APART = 0.06;

/** The colors that say something, for eyes that see them differently. */
@Component({
  selector: 'studio-telling-colors',
  imports: [FormField, Icon, Select, TextPipe],
  templateUrl: './telling-colors.html',
  styleUrl: './telling-colors.scss',
})
export class TellingColors {
  readonly theme = input.required<Theme>();

  private readonly texts = inject(Texts);
  protected readonly kinds = KINDS;
  protected readonly vision = signal<string>('deuteranopia');
  protected readonly seen = computed(() => {
    const colors = { ...STANDARD_COLORS, ...this.theme() };
    return TELLING.map((name) => ({
      name,
      label: COLOR_LABELS[name],
      color: asSeenWith(this.vision() as ColorVision, colors[name]),
    }));
  });
  protected readonly alike = computed(() => {
    const seen = this.seen();
    return seen.flatMap((one, index) =>
      seen
        .slice(index + 1)
        .filter(({ color }) => colorDistance(one.color, color) < APART)
        .map((other) => ({
          one: this.texts.text(one.label),
          other: this.texts.text(other.label),
        })),
    );
  });
}
