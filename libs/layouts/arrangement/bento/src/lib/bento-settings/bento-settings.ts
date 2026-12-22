import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { BentoOptions, readBentoOptions } from '../bento-options';

/** The studio's form for a bento grid. */
@Component({
  selector: 'layout-bento-settings',
  imports: [Checkbox, Input, Select, TextPipe],
  templateUrl: './bento-settings.html',
  styleUrl: './bento-settings.scss',
})
export class BentoSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readBentoOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof BentoOptions, value: unknown): void {
    const cleaned = readBentoOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
