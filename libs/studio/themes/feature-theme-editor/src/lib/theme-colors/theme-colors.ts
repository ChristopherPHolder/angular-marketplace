import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Theme,
  ThemeName,
  findContrastProblems,
} from '@marketplace/core/theming/util';
import {
  ColorPicker,
  ColorSwatch,
} from '@marketplace/design-system/color-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { COLOR_LABELS } from '@marketplace/studio/themes/ui';

export interface ThemeChange {
  readonly name: ThemeName;
  readonly value: string;
}

/** What a market gets when it doesn't choose. The same as in the app. */
const STANDARD: Partial<Record<ThemeName, string>> = {
  'color-primary': '#1f5eff',
  'color-on-primary': '#ffffff',
  'color-background': '#ffffff',
  'color-surface': '#f5f6f8',
  'color-text': '#16181d',
  'color-text-muted': '#5b6270',
  'color-border': '#d5d9e0',
  'color-success': '#17703a',
  'color-warning': '#8a5300',
  'color-danger': '#b3261e',
  'color-focus': '#1f5eff',
};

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
  readonly locked = input(false);
  readonly changed = output<ThemeChange>();

  protected readonly colors = computed(() => {
    const theme = this.theme();
    const problems = findContrastProblems(theme);
    return (Object.keys(STANDARD) as ThemeName[]).map((name) => ({
      name,
      label: COLOR_LABELS[name] ?? name,
      value: theme[name] ?? STANDARD[name] ?? '',
      swatches: name === 'color-primary' ? MAIN_COLORS : [],
      isHard: problems.some(({ color }) => color === name),
    }));
  });
}
