import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import {
  ResizablePanesOptions,
  readResizablePanesOptions,
} from '../resizable-panes-options';

/** The studio's form for resizable panes. */
@Component({
  selector: 'layout-resizable-panes-settings',
  imports: [Checkbox, Input, TextPipe],
  templateUrl: './resizable-panes-settings.html',
  styleUrl: './resizable-panes-settings.scss',
})
export class ResizablePanesSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readResizablePanesOptions(this.options()),
  );

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof ResizablePanesOptions, value: unknown): void {
    const cleaned = readResizablePanesOptions({
      ...this.options(),
      [name]: value,
    });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }

  /** Not a number while the field is empty, which brings back the default. */
  protected numberIn(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
