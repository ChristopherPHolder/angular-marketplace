import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readStepsOptions } from '../steps-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-checkout-steps-settings',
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

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
