import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { AccordionOptions, readAccordionOptions } from '../accordion-options';

/** The studio's form for an accordion. */
@Component({
  selector: 'layout-accordion-settings',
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

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof AccordionOptions, value: unknown): void {
    const cleaned = readAccordionOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
