import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ColumnsOptions, readColumnsOptions } from '../columns-options';

/** The studio's form for columns. */
@Component({
  selector: 'layout-columns-settings',
  imports: [TextPipe],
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
}
