import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitMapOptions } from '../split-map-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-results-split-map-settings',
  imports: [TextPipe],
  templateUrl: './split-map-settings.html',
  styleUrl: './split-map-settings.scss',
})
export class SplitMapSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSplitMapOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
