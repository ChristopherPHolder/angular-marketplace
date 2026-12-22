import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EvenGridOptions, readEvenGridOptions } from '../even-grid-options';

/** The studio's form for an even grid. */
@Component({
  selector: 'layout-even-grid-settings',
  imports: [TextPipe],
  templateUrl: './even-grid-settings.html',
  styleUrl: './even-grid-settings.scss',
})
export class EvenGridSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readEvenGridOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof EvenGridOptions, value: unknown): void {
    const cleaned = readEvenGridOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
