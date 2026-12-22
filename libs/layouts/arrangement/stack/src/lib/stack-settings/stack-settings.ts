import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StackOptions, readStackOptions } from '../stack-options';

/** The studio's form for a stack. */
@Component({
  selector: 'layout-stack-settings',
  imports: [TextPipe],
  templateUrl: './stack-settings.html',
  styleUrl: './stack-settings.scss',
})
export class StackSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readStackOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof StackOptions, value: unknown): void {
    const cleaned = readStackOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
