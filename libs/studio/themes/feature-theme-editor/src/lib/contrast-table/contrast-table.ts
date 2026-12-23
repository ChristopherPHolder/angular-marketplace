import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import {
  contrastsOf,
  STANDARD_COLORS,
  Theme,
} from '@marketplace/core/theming/util';
import { Icon } from '@marketplace/design-system/icon';
import { COLOR_LABELS } from '@marketplace/studio/themes/ui';

/** Every color somebody has to read or see, on what is behind it. */
@Component({
  selector: 'studio-contrast-table',
  imports: [Icon, NumberPipe, TextPipe],
  templateUrl: './contrast-table.html',
  styleUrl: './contrast-table.scss',
})
export class ContrastTable {
  /** As people see it: by day or at night. */
  readonly theme = input.required<Theme>();

  protected readonly rows = computed(() => {
    const colors = { ...STANDARD_COLORS, ...this.theme() };
    return contrastsOf(this.theme()).map(({ color, on, contrast, needed }) => ({
      id: `${color} ${on}`,
      color: colors[color],
      back: colors[on],
      names: { color: COLOR_LABELS[color], on: COLOR_LABELS[on] },
      // Never rounded up: 4.46 isn't enough.
      contrast: Math.floor(contrast * 10) / 10,
      needed,
      isHard: contrast < needed,
    }));
  });
}
