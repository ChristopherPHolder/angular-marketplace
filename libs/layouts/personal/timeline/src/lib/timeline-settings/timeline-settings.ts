import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTimelineOptions } from '../timeline-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-personal-timeline-settings',
  imports: [TextPipe],
  templateUrl: './timeline-settings.html',
  styleUrl: './timeline-settings.scss',
})
export class TimelineSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readTimelineOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
