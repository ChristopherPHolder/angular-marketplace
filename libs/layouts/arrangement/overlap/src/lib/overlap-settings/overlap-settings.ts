import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Select } from '@marketplace/design-system/select';
import { OverlapOptions, readOverlapOptions } from '../overlap-options';

/** The studio's form for overlapping widgets. */
@Component({
  selector: 'layout-overlap-settings',
  imports: [Checkbox, Select, TextPipe],
  templateUrl: './overlap-settings.html',
  styleUrl: './overlap-settings.scss',
})
export class OverlapSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readOverlapOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof OverlapOptions, value: unknown): void {
    const cleaned = readOverlapOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
