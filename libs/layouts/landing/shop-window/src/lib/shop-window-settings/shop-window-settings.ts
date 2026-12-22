import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readShopWindowOptions } from '../shop-window-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-shop-window-settings',
  imports: [TextPipe],
  templateUrl: './shop-window-settings.html',
  styleUrl: './shop-window-settings.scss',
})
export class ShopWindowSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readShopWindowOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
