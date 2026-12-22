import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readMagazineOptions } from '../magazine-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-magazine-settings',
  imports: [TextPipe],
  templateUrl: './magazine-settings.html',
  styleUrl: './magazine-settings.scss',
})
export class MagazineSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readMagazineOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
