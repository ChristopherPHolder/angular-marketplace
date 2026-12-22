import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readLinkHubOptions } from '../link-hub-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-landing-link-hub-settings',
  imports: [TextPipe],
  templateUrl: './link-hub-settings.html',
  styleUrl: './link-hub-settings.scss',
})
export class LinkHubSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readLinkHubOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
