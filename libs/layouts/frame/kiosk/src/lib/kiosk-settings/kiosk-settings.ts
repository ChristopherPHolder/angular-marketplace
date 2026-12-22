import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readKioskOptions } from '../kiosk-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-kiosk-settings',
  imports: [TextPipe],
  templateUrl: './kiosk-settings.html',
  styleUrl: './kiosk-settings.scss',
})
export class KioskSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readKioskOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
