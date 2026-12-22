import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PopUpOptions, readPopUpOptions } from '../pop-up-options';

/** The studio's form for a pop-up. */
@Component({
  selector: 'layout-pop-up-settings',
  imports: [TextPipe],
  templateUrl: './pop-up-settings.html',
  styleUrl: './pop-up-settings.scss',
})
export class PopUpSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readPopUpOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof PopUpOptions, value: unknown): void {
    const cleaned = readPopUpOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
