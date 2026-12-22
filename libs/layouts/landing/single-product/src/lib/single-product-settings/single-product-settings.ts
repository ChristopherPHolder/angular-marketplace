import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSingleProductOptions } from '../single-product-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-single-product-settings',
  imports: [TextPipe],
  templateUrl: './single-product-settings.html',
  styleUrl: './single-product-settings.scss',
})
export class SingleProductSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSingleProductOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
