import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Theme, ThemeName } from '@marketplace/core/theming/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';

interface Choice {
  readonly value: string;
  readonly label: string;
}

/** Fonts people have already: a theme can't load one. The first that is there is used. */
const FONTS: readonly Choice[] = [
  { label: 'The one of the device', value: 'system-ui, sans-serif' },
  { label: 'Clear and modern', value: '"Avenir Next", "Segoe UI", sans-serif' },
  { label: 'Plain', value: '"Helvetica Neue", Arial, sans-serif' },
  {
    label: 'Soft and round',
    value: '"SF Pro Rounded", "Nunito Sans", system-ui, sans-serif',
  },
  { label: 'Friendly', value: '"Trebuchet MS", "Segoe UI", sans-serif' },
  { label: 'Elegant', value: '"Optima", "Candara", "Gill Sans", sans-serif' },
  {
    label: 'Like a book',
    value: '"Iowan Old Style", "Palatino Linotype", Georgia, serif',
  },
  { label: 'Like a newspaper', value: 'Georgia, "Times New Roman", serif' },
  {
    label: 'Like a poster',
    value: '"Rockwell", "Roboto Slab", Georgia, serif',
  },
];
const SHADOWS: readonly Choice[] = [
  { label: 'None', value: 'none' },
  { label: 'Soft', value: '0 2px 12px rgb(0 0 0 / 12%)' },
  { label: 'Deep', value: '0 12px 36px rgb(0 0 0 / 22%)' },
];
const MOTIONS: readonly Choice[] = [
  { label: 'Still', value: '0s' },
  { label: 'Quick', value: '120ms' },
  { label: 'Normal', value: '200ms' },
  { label: 'Calm', value: '360ms' },
];

/** Corners, distances, letters and how fast things move. */
@Component({
  selector: 'studio-theme-shape',
  imports: [FormField, Select, Slider, TextPipe],
  templateUrl: './theme-shape.html',
  styleUrl: './theme-shape.scss',
})
export class ThemeShape {
  readonly theme = input.required<Theme>();
  readonly locked = input(false);
  readonly changed = output<{ name: ThemeName; value: string }>();

  protected readonly pixels = (value: number) => `${value} px`;
  protected readonly radius = computed(() => inPixels(this.theme().radius, 8));
  protected readonly space = computed(() => inPixels(this.theme().space, 4));
  protected readonly choices = computed(() => {
    const theme = this.theme();
    const choice = (
      name: ThemeName,
      label: string,
      known: readonly Choice[],
      standard: string,
    ) => {
      const value = theme[name] ?? standard;
      // A market may have something of its own, and keeps it until it chooses.
      const options = known.some((one) => one.value === value)
        ? known
        : [{ value, label: 'As it is' }, ...known];
      return { name, label, value, options };
    };
    return [
      choice('font-heading', 'Letters of headings', FONTS, FONTS[0].value),
      choice('font-body', 'Letters of texts', FONTS, FONTS[0].value),
      choice('shadow', 'Shadows', SHADOWS, SHADOWS[1].value),
      choice('motion', 'Movement', MOTIONS, MOTIONS[2].value),
    ];
  });
}

function inPixels(length: string | undefined, standard: number): number {
  if (length === undefined) return standard;
  const value = Number.parseFloat(length);
  return length.endsWith('px') ? value : value * 16;
}
