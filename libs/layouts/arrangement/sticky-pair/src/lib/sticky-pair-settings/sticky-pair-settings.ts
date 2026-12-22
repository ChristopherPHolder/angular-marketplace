import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import {
  StickyPairOptions,
  readStickyPairOptions,
} from '../sticky-pair-options';

/** The studio's form for a pair of which one stays in view. */
@Component({
  selector: 'layout-sticky-pair-settings',
  imports: [Checkbox, Input, Select, TextPipe],
  templateUrl: './sticky-pair-settings.html',
  styleUrl: './sticky-pair-settings.scss',
})
export class StickyPairSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readStickyPairOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof StickyPairOptions, value: unknown): void {
    const cleaned = readStickyPairOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
