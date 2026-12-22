import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readImmersiveOptions } from '../immersive-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-immersive-settings',
  imports: [TextPipe],
  templateUrl: './immersive-settings.html',
  styleUrl: './immersive-settings.scss',
})
export class ImmersiveSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readImmersiveOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
