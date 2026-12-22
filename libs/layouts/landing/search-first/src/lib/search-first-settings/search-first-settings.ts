import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSearchFirstOptions } from '../search-first-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-search-first-settings',
  imports: [TextPipe],
  templateUrl: './search-first-settings.html',
  styleUrl: './search-first-settings.scss',
})
export class SearchFirstSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSearchFirstOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
