import { Component, computed } from '@angular/core';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { starNames } from '../rating';

/** Rating in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-rating-settings',
  imports: [OptionsSetting, UsageSettings],
  templateUrl: './rating-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class RatingSettings extends FieldSettings {
  protected readonly names = computed(() => starNames(this.settings()));
}
