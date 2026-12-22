import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { StickyBarOptions, readStickyBarOptions } from '../sticky-bar-options';

/** The studio's form for a sticky bar. */
@Component({
  selector: 'layout-sticky-bar-settings',
  imports: [Checkbox, Input, Select, TextPipe],
  templateUrl: './sticky-bar-settings.html',
  styleUrl: './sticky-bar-settings.scss',
})
export class StickyBarSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readStickyBarOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof StickyBarOptions, value: unknown): void {
    const cleaned = readStickyBarOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
