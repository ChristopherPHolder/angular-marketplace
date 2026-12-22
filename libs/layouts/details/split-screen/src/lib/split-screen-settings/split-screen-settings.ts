import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitScreenOptions } from '../split-screen-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-split-screen-settings',
  imports: [TextPipe],
  templateUrl: './split-screen-settings.html',
  styleUrl: './split-screen-settings.scss',
})
export class SplitScreenSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSplitScreenOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
