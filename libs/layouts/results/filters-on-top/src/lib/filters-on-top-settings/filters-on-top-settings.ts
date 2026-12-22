import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFiltersOnTopOptions } from '../filters-on-top-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-results-filters-on-top-settings',
  imports: [TextPipe],
  templateUrl: './filters-on-top-settings.html',
  styleUrl: './filters-on-top-settings.scss',
})
export class FiltersOnTopSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readFiltersOnTopOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
