import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTabsOptions } from '../tabs-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-personal-tabs-settings',
  imports: [TextPipe],
  templateUrl: './tabs-settings.html',
  styleUrl: './tabs-settings.scss',
})
export class TabsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() => readTabsOptions(this.options()));

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
