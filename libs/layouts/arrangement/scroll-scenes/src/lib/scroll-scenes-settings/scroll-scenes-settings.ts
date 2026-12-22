import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Select } from '@marketplace/design-system/select';
import {
  ScrollScenesOptions,
  readScrollScenesOptions,
} from '../scroll-scenes-options';

/** The studio's form for scroll scenes. */
@Component({
  selector: 'layout-scroll-scenes-settings',
  imports: [Checkbox, Select, TextPipe],
  templateUrl: './scroll-scenes-settings.html',
  styleUrl: './scroll-scenes-settings.scss',
})
export class ScrollScenesSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readScrollScenesOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof ScrollScenesOptions, value: unknown): void {
    const cleaned = readScrollScenesOptions({
      ...this.options(),
      [name]: value,
    });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
