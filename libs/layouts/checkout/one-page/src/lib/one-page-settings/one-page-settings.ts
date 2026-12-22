import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readOnePageOptions } from '../one-page-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-checkout-one-page-settings',
  imports: [TextPipe],
  templateUrl: './one-page-settings.html',
  styleUrl: './one-page-settings.scss',
})
export class OnePageSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readOnePageOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
