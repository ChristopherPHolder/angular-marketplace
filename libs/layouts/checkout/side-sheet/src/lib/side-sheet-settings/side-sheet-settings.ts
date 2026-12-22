import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideSheetOptions } from '../side-sheet-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-checkout-side-sheet-settings',
  imports: [TextPipe],
  templateUrl: './side-sheet-settings.html',
  styleUrl: './side-sheet-settings.scss',
})
export class SideSheetSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSideSheetOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
