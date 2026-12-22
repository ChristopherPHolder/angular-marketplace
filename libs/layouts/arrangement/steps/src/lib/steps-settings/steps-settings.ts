import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StepsOptions, readStepsOptions } from '../steps-options';

/** The studio's form for steps. */
@Component({
  selector: 'layout-steps-settings',
  imports: [TextPipe],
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
}
