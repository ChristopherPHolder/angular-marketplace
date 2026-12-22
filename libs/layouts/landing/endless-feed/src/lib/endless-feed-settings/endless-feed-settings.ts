import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readEndlessFeedOptions } from '../endless-feed-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-endless-feed-settings',
  imports: [TextPipe],
  templateUrl: './endless-feed-settings.html',
  styleUrl: './endless-feed-settings.scss',
})
export class EndlessFeedSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readEndlessFeedOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
