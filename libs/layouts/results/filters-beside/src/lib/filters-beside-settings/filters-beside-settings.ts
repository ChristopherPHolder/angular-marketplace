import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFiltersBesideOptions } from '../filters-beside-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-results-filters-beside-settings',
  imports: [TextPipe],
  templateUrl: './filters-beside-settings.html',
  styleUrl: './filters-beside-settings.scss',
})
export class FiltersBesideSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readFiltersBesideOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
