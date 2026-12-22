import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Select } from '@marketplace/design-system/select';
import { SidebarOptions, readSidebarOptions } from '../sidebar-options';

/** The studio's form for a main part with a sidebar. */
@Component({
  selector: 'layout-sidebar-settings',
  imports: [Checkbox, Select, TextPipe],
  templateUrl: './sidebar-settings.html',
  styleUrl: './sidebar-settings.scss',
})
export class SidebarSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSidebarOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof SidebarOptions, value: unknown): void {
    const cleaned = readSidebarOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
