import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { MasonryOptions, readMasonryOptions } from '../masonry-options';

/** The studio's form for a masonry wall. */
@Component({
  selector: 'layout-masonry-settings',
  imports: [Input, Select, TextPipe],
  templateUrl: './masonry-settings.html',
  styleUrl: './masonry-settings.scss',
})
export class MasonrySettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readMasonryOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof MasonryOptions, value: unknown): void {
    const cleaned = readMasonryOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
