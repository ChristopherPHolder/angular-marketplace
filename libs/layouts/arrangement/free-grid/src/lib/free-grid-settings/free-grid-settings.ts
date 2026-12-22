import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import {
  FreeGridOptions,
  readFreeGridOptions,
  Place,
} from '../free-grid-options';

/** The studio's form for a free grid. */
@Component({
  selector: 'layout-free-grid-settings',
  imports: [Input, Select, TextPipe],
  templateUrl: './free-grid-settings.html',
  styleUrl: './free-grid-settings.scss',
})
export class FreeGridSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readFreeGridOptions(this.options()),
  );

  protected readonly parts = [
    { name: 'column', label: 'Column', most: 12 },
    { name: 'row', label: 'Row', most: 100 },
    { name: 'width', label: 'Width', most: 12 },
    { name: 'height', label: 'Height', most: 20 },
  ] as const;

  protected move(index: number, part: keyof Place, value: number): void {
    const { places } = this.settings();
    const moved = { ...places[index], [part]: value };
    this.change('places', places.with(index, moved));
  }

  /** Below the others, so nothing is covered. */
  protected addPlace(): void {
    const { places } = this.settings();
    const row = Math.max(1, ...places.map((one) => one.row + one.height));
    this.change('places', [...places, { column: 1, row, width: 6, height: 2 }]);
  }

  protected removePlace(): void {
    this.change('places', this.settings().places.slice(0, -1));
  }

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof FreeGridOptions, value: unknown): void {
    const cleaned = readFreeGridOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
