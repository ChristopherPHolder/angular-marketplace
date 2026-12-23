import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Theme } from '@marketplace/core/theming/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';
import { Choice, ThemeChange, choiceOf } from '../theme-change';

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

const BUTTONS: readonly Choice[] = [
  { label: 'Like everything else', value: '' },
  { label: 'Square', value: '0px' },
  { label: 'A little round', value: '6px' },
  { label: 'Like a pill', value: '999px' },
];
const CARDS: readonly Choice[] = [
  { label: 'Like everything else', value: '' },
  { label: 'Square', value: '0px' },
  { label: 'Round', value: '16px' },
  { label: 'Very round', value: '28px' },
];

/** Corners, distances and how fast things move. */
@Component({
  selector: 'studio-theme-shape',
  imports: [FormField, Select, Slider, TextPipe],
  templateUrl: './theme-shape.html',
  styleUrl: './theme-shape.scss',
})
export class ThemeShape {
  readonly theme = input.required<Theme>();
  readonly locked = input(false);
  readonly changed = output<ThemeChange>();

  protected readonly pixels = (value: number) => `${value} px`;
  protected readonly radius = computed(() => inPixels(this.theme().radius, 8));
  protected readonly space = computed(() => inPixels(this.theme().space, 4));
  protected readonly choices = computed(() => {
    const theme = this.theme();
    return [
      choiceOf(theme, 'radius-button', 'Corners of buttons', BUTTONS),
      choiceOf(theme, 'radius-card', 'Corners of cards', CARDS),
      choiceOf(theme, 'shadow', 'Shadows', SHADOWS, SHADOWS[1].value),
      choiceOf(theme, 'motion', 'Movement', MOTIONS, MOTIONS[2].value),
    ];
  });
}

function inPixels(length: string | undefined, standard: number): number {
  if (length === undefined) return standard;
  const value = Number.parseFloat(length);
  return length.endsWith('px') ? value : value * 16;
}
