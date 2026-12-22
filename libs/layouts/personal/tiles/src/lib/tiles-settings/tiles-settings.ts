import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTilesOptions } from '../tiles-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-personal-tiles-settings',
  imports: [TextPipe],
  templateUrl: './tiles-settings.html',
  styleUrl: './tiles-settings.scss',
})
export class TilesSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readTilesOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
