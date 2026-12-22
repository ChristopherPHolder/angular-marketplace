import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';
import { COLOUR_NAMES } from '../colour';
import { ColourDot } from '../colour-dot/colour-dot';

/** Colour in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-colour-settings',
  imports: [Checkbox, ColourDot, Switch, TextPipe],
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
export class ColourSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  protected readonly colours = COLOUR_NAMES;

  protected toggle(colour: string): void {
    const chosen = toggleItem(this.settings().options ?? [], colour);
    this.change({ options: chosen.length ? chosen : undefined });
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }
}

/** Anything but an attribute isn't a version of the settings. */
function readDraft(value: unknown): Partial<AttributeDefinition> {
  const isAttribute =
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    'label' in value &&
    'type' in value;
  return isAttribute ? (value as Partial<AttributeDefinition>) : {};
}
