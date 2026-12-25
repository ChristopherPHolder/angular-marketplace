import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { takesOwnWords } from '../multiple-choice';

/** Multiple choice in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-multiple-choice-settings',
  imports: [OptionsSetting, Switch, TextPipe, UsageSettings],
  templateUrl: './multiple-choice-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class MultipleChoiceSettings extends FieldSettings {
  protected readonly isOpen = computed(() =>
    takesOwnWords(this.settings().settings),
  );
}
