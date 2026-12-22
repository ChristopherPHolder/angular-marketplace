import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readDistractionFreeOptions } from '../distraction-free-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-distraction-free-settings',
  imports: [TextPipe],
  templateUrl: './distraction-free-settings.html',
  styleUrl: './distraction-free-settings.scss',
})
export class DistractionFreeSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readDistractionFreeOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
