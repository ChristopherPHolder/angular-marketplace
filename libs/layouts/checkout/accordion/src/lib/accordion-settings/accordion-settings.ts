import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readAccordionOptions } from '../accordion-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-checkout-accordion-settings',
  imports: [TextPipe],
  templateUrl: './accordion-settings.html',
  styleUrl: './accordion-settings.scss',
})
export class AccordionSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readAccordionOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
