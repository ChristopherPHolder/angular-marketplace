import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardOptions } from '../dashboard-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-dashboard-settings',
  imports: [TextPipe],
  templateUrl: './dashboard-settings.html',
  styleUrl: './dashboard-settings.scss',
})
export class DashboardSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readDashboardOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
