import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readHeaderAndFooterOptions } from '../header-and-footer-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-frame-header-and-footer-settings',
  imports: [TextPipe],
  templateUrl: './header-and-footer-settings.html',
  styleUrl: './header-and-footer-settings.scss',
})
export class HeaderAndFooterSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readHeaderAndFooterOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
