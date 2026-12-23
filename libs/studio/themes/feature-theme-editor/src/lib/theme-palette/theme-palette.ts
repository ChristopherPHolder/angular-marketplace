import {
  Component,
  computed,
  input,
  linkedSignal,
  model,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { STANDARD_COLORS, Theme } from '@marketplace/core/theming/util';
import { Button } from '@marketplace/design-system/button';
import { ColorPicker } from '@marketplace/design-system/color-picker';
import { Dialog } from '@marketplace/design-system/dialog';
import { FormField } from '@marketplace/design-system/form-field';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Slider } from '@marketplace/design-system/slider';
import { Switch } from '@marketplace/design-system/switch';
import {
  forTheNight,
  Mood,
  paletteFrom,
} from '@marketplace/studio/themes/data-access';
import { ThemeSample } from '@marketplace/studio/themes/ui';

/** Makes every color from the main one. Whatever comes in, everybody can read what comes out. */
@Component({
  selector: 'studio-theme-palette',
  imports: [
    Button,
    ColorPicker,
    Dialog,
    FormField,
    SegmentedControl,
    SegmentedOption,
    Slider,
    Switch,
    TextPipe,
    ThemeSample,
  ],
  templateUrl: './theme-palette.html',
  styleUrl: './theme-palette.scss',
})
export class ThemePalette {
  /** The theme it starts from. Its corners and letters show in the sample. */
  readonly theme = input.required<Theme>();
  readonly open = model(false);
  readonly made = output<Theme>();

  protected readonly main = linkedSignal(
    () => this.theme()['color-primary'] ?? STANDARD_COLORS['color-primary'],
  );
  protected readonly mood = signal<string>('light');
  protected readonly tint = signal(50);
  protected readonly withNight = signal(false);
  protected readonly percent = (value: number) => `${value} %`;

  protected readonly day = computed(
    () =>
      ({ ...this.theme(), ...this.palette(this.mood() as Mood) }) as Record<
        string,
        string
      >,
  );
  protected readonly night = computed(() =>
    this.mood() === 'light' && this.withNight()
      ? ({ ...this.theme(), ...this.palette('dark') } as Record<string, string>)
      : undefined,
  );

  protected use(): void {
    this.open.set(false);
    this.made.emit({
      ...this.palette(this.mood() as Mood),
      ...(this.night() && forTheNight(this.palette('dark'))),
    });
  }

  /** A half written code keeps the colors of before. */
  private palette(mood: Mood) {
    const main = this.main() || STANDARD_COLORS['color-primary'];
    return paletteFrom(main, { mood, tint: this.tint() / 100 });
  }
}
