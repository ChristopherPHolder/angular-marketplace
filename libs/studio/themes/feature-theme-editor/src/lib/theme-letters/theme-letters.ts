import { Component, computed, input, output } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Theme } from '@marketplace/core/theming/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';
import { Choice, choiceOf, ThemeChange } from '../theme-change';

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
/** The sizes the app writes in, as shares of the usual one. */
const STEPS = [
  { label: 'Title of a page', share: 2, isHeading: true },
  { label: 'Title of a part', share: 1.5, isHeading: true },
  { label: 'Title of something in it', share: 1.125, isHeading: true },
  { label: 'What people read', share: 1, isHeading: false },
  { label: 'What stands beside it', share: 0.875, isHeading: false },
];

/** Which letters, how big, and what a page looks like in them. */
@Component({
  selector: 'studio-theme-letters',
  imports: [FormField, NumberPipe, Select, Slider, TextPipe],
  templateUrl: './theme-letters.html',
  styleUrl: './theme-letters.scss',
})
export class ThemeLetters {
  readonly theme = input.required<Theme>();
  readonly locked = input(false);
  readonly changed = output<ThemeChange>();

  protected readonly percent = (value: number) => `${value} %`;
  protected readonly size = computed(() =>
    Number.parseFloat(this.theme()['text-size'] ?? '100'),
  );
  protected readonly choices = computed(() => [
    choiceOf(this.theme(), 'font-heading', 'Letters of headings', FONTS),
    choiceOf(this.theme(), 'font-body', 'Letters of texts', FONTS),
  ]);
  protected readonly steps = computed(() => {
    const theme = this.theme();
    return STEPS.map(({ share, ...step }) => ({
      ...step,
      pixels: Math.round(share * 16 * this.size()) / 100,
      font:
        theme[step.isHeading ? 'font-heading' : 'font-body'] ?? FONTS[0].value,
    }));
  });
}
