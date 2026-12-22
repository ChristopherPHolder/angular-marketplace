import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFullScreenFeedOptions } from '../full-screen-feed-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-results-full-screen-feed-settings',
  imports: [TextPipe],
  templateUrl: './full-screen-feed-settings.html',
  styleUrl: './full-screen-feed-settings.scss',
})
export class FullScreenFeedSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readFullScreenFeedOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
