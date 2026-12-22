import { Component, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Switch } from '@marketplace/design-system/switch';
import { toggleItem } from '@marketplace/toolkit/collections';
import { COMMON_LANGUAGES } from '../language';
import { LanguagePipe } from '../language-pipe';

/** Language in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-language-settings',
  imports: [Checkbox, LanguagePipe, Switch, TextPipe],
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
export class LanguageSettings {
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

  protected readonly codes = COMMON_LANGUAGES;

  protected toggle(code: string): void {
    const chosen = toggleItem(this.settings().options ?? [], code);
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
