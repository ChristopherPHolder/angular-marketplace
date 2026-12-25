import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { SIZE_CHARTS } from '../size';

/** Size in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-size-settings',
  imports: [Button, OptionsSetting, TextPipe, UsageSettings],
  templateUrl: './size-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }

    .charts {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class SizeSettings extends FieldSettings {
  protected readonly charts = SIZE_CHARTS;
}
