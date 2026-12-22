import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readGalleryFirstOptions } from '../gallery-first-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-details-gallery-first-settings',
  imports: [TextPipe],
  templateUrl: './gallery-first-settings.html',
  styleUrl: './gallery-first-settings.scss',
})
export class GalleryFirstSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readGalleryFirstOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
