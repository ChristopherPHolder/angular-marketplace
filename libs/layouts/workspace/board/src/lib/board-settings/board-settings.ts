import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readBoardOptions } from '../board-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-board-settings',
  imports: [TextPipe],
  templateUrl: './board-settings.html',
  styleUrl: './board-settings.scss',
})
export class BoardSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readBoardOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
