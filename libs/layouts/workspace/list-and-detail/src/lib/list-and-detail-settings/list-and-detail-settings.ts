import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readListAndDetailOptions } from '../list-and-detail-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-list-and-detail-settings',
  imports: [TextPipe],
  templateUrl: './list-and-detail-settings.html',
  styleUrl: './list-and-detail-settings.scss',
})
export class ListAndDetailSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readListAndDetailOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
