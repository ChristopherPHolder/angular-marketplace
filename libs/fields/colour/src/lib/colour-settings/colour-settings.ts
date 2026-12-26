import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { toggleItem } from '@marketplace/toolkit/collections';
import { FieldSettings, UsageSettings } from '@marketplace/fields/shared';
import { COLOUR_NAMES } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-colour-settings',
  imports: [Checkbox, ColourDot, TextPipe, UsageSettings],
  templateUrl: './colour-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }

    fieldset {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(8em, 1fr));
      gap: var(--space);
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      font-weight: 600;
    }
    p {
      grid-column: 1 / -1;
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class ColourSettings extends FieldSettings {
  protected readonly colours = COLOUR_NAMES;

  protected toggle(colour: string): void {
    const chosen = toggleItem(this.settings().options ?? [], colour);
    this.choose(chosen);
  }
}
