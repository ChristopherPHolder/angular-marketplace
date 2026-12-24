import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  COLOR_NAMES,
  Theme,
  atNight,
  byDay,
  colorsOf,
  findContrastProblems,
  nightNameOf,
} from '@marketplace/core/theming/util';
import {
  ColorPicker,
  ColorSwatch,
} from '@marketplace/design-system/color-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { COLOR_LABELS } from '@marketplace/studio/themes/ui';
import { ThemeChange } from '../theme-change';

/** Ones that can be read on white, to try out quickly. */
const MAIN_COLORS: readonly ColorSwatch[] = [
  { color: '#1f5eff', label: 'Blue' },
  { color: '#0f766e', label: 'Teal' },
  { color: '#3f6b22', label: 'Leaf green' },
  { color: '#8f1d2c', label: 'Cherry' },
  { color: '#6a2fd6', label: 'Violet' },
  { color: '#22262b', label: 'Ink' },
];

/** One line for each color, the ones people notice most first. */
@Component({
  selector: 'studio-theme-colors',
  imports: [ColorPicker, FormField, TextPipe],
  templateUrl: './theme-colors.html',
  styleUrl: './theme-colors.scss',
})
export class ThemeColors {
  readonly theme = input.required<Theme>();
  /** Changes the colors for the night, which start as those by day. */
  readonly atNight = input(false);
  readonly locked = input(false);
  readonly changed = output<ThemeChange>();

  protected readonly colors = computed(() => {
    const [theme, isNight] = [this.theme(), this.atNight()];
    const shown = colorsOf(isNight ? atNight(theme) : byDay(theme));
    const problems = findContrastProblems(theme).filter(
      (problem) => !!problem.atNight === isNight,
    );
    return COLOR_NAMES.map((color) => {
      const name = isNight ? nightNameOf(color) : color;
      return {
        name,
        label: COLOR_LABELS[color],
        value: shown[color],
        swatches: color === 'color-primary' ? MAIN_COLORS : [],
        isHard: problems.some((problem) => problem.color === color),
      };
    });
  });
}
