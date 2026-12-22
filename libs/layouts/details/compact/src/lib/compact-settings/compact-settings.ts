import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readCompactOptions } from '../compact-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-compact-settings',
  imports: [TextPipe],
  templateUrl: './compact-settings.html',
  styleUrl: './compact-settings.scss',
})
export class CompactSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readCompactOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
