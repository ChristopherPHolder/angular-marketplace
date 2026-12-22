import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideMenuOptions } from '../side-menu-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-personal-side-menu-settings',
  imports: [TextPipe],
  templateUrl: './side-menu-settings.html',
  styleUrl: './side-menu-settings.scss',
})
export class SideMenuSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSideMenuOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
