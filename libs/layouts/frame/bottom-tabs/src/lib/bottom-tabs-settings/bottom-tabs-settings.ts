import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readBottomTabsOptions } from '../bottom-tabs-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-bottom-tabs-settings',
  imports: [TextPipe],
  templateUrl: './bottom-tabs-settings.html',
  styleUrl: './bottom-tabs-settings.scss',
})
export class BottomTabsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readBottomTabsOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
