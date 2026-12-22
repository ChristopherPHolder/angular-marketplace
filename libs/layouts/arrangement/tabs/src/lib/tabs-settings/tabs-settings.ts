import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Select } from '@marketplace/design-system/select';
import { TabsOptions, readTabsOptions } from '../tabs-options';

/** The studio's form for tabs. */
@Component({
  selector: 'layout-tabs-settings',
  imports: [Select, TextPipe],
  templateUrl: './tabs-settings.html',
  styleUrl: './tabs-settings.scss',
})
export class TabsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() => readTabsOptions(this.options()));

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof TabsOptions, value: unknown): void {
    const cleaned = readTabsOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
