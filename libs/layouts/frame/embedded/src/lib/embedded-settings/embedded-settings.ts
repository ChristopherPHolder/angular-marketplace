import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readEmbeddedOptions } from '../embedded-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-embedded-settings',
  imports: [TextPipe],
  templateUrl: './embedded-settings.html',
  styleUrl: './embedded-settings.scss',
})
export class EmbeddedSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readEmbeddedOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
