import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { DrawerOptions, readDrawerOptions } from '../drawer-options';

/** The studio's form for a drawer. */
@Component({
  selector: 'layout-drawer-settings',
  imports: [Input, Select, TextPipe],
  templateUrl: './drawer-settings.html',
  styleUrl: './drawer-settings.scss',
})
export class DrawerSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readDrawerOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof DrawerOptions, value: unknown): void {
    const cleaned = readDrawerOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
