import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardGridOptions } from '../dashboard-grid-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-dashboard-grid-settings',
  imports: [TextPipe],
  templateUrl: './dashboard-grid-settings.html',
  styleUrl: './dashboard-grid-settings.scss',
})
export class DashboardGridSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readDashboardGridOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
