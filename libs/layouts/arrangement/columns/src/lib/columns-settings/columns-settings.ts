import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { ColumnsOptions, readColumnsOptions } from '../columns-options';

/** The studio's form for columns. */
@Component({
  selector: 'layout-columns-settings',
  imports: [Checkbox, Input, Select, TextPipe],
  templateUrl: './columns-settings.html',
  styleUrl: './columns-settings.scss',
})
export class ColumnsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readColumnsOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof ColumnsOptions, value: unknown): void {
    const cleaned = readColumnsOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
