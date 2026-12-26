import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { wantsModels } from '../file';

/** File in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-file-settings',
  imports: [Switch, TextPipe, UsageSettings],
  templateUrl: './file-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class FileSettings extends FieldSettings {
  protected readonly isModels = computed(() =>
    wantsModels(this.settings().settings),
  );
}
