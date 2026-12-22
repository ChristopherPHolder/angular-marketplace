import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { StepsOptions, readStepsOptions } from '../steps-options';

/** The studio's form for steps. */
@Component({
  selector: 'layout-steps-settings',
  imports: [Input, Select, TextPipe],
  templateUrl: './steps-settings.html',
  styleUrl: './steps-settings.scss',
})
export class StepsSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readStepsOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof StepsOptions, value: unknown): void {
    const cleaned = readStepsOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
