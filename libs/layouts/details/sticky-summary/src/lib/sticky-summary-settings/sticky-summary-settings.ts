import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readStickySummaryOptions } from '../sticky-summary-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-sticky-summary-settings',
  imports: [TextPipe],
  templateUrl: './sticky-summary-settings.html',
  styleUrl: './sticky-summary-settings.scss',
})
export class StickySummarySettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readStickySummaryOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
