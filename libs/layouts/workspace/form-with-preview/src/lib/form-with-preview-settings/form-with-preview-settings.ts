import { Component, computed, input, output } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFormWithPreviewOptions } from '../form-with-preview-options';

/** Edits the options of this layout in the studio. */
@Component({
  selector: 'layout-workspace-form-with-preview-settings',
  imports: [TextPipe],
  templateUrl: './form-with-preview-settings.html',
  styleUrl: './form-with-preview-settings.scss',
})
export class FormWithPreviewSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readFormWithPreviewOptions(this.options()),
  );

  protected change(changed: Options): void {
    this.optionsChange.emit({ ...this.options(), ...changed });
  }
}
