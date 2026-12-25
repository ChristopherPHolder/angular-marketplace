import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { COMMON_LANGUAGES } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-language-settings',
  imports: [Checkbox, LanguagePipe, TextPipe, UsageSettings],
  templateUrl: './language-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }

    fieldset {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(9em, 1fr));
      gap: var(--space);
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      font-weight: 600;
    }
  `,
})
export class LanguageSettings extends FieldSettings {
  protected readonly codes = COMMON_LANGUAGES;

  protected toggle(code: string): void {
    const chosen = toggleItem(this.settings().options ?? [], code);
    this.choose(chosen);
  }
}
