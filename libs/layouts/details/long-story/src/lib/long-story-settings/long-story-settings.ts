import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readLongStoryOptions } from '../long-story-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-long-story-settings',
  imports: [TextPipe],
  templateUrl: './long-story-settings.html',
  styleUrl: './long-story-settings.scss',
})
export class LongStorySettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readLongStoryOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
