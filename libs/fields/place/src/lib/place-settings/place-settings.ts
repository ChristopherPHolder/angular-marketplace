import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { isSpot } from '../place';

/** Place in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-place-settings',
  imports: [OptionsSetting, Switch, TextPipe, UsageSettings],
  templateUrl: './place-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PlaceSettings extends FieldSettings {
  protected readonly isExact = computed(() => isSpot(this.settings().settings));

  /** A filter by names makes no sense for spots, and the other way around. */
  protected ask(exact: boolean): void {
    const { filter } = this.settings();
    this.setOwn({ exact: exact || undefined });
    if (filter) this.change({ filter: exact ? 'yes-no' : 'list' });
  }
}
