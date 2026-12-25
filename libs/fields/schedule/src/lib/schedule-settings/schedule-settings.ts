import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { showsOpening } from '../schedule';

/** Schedule in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-schedule-settings',
  imports: [Switch, TextPipe, UsageSettings],
  templateUrl: './schedule-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class ScheduleSettings extends FieldSettings {
  protected readonly isOpening = computed(() =>
    showsOpening(this.settings().settings),
  );
}
