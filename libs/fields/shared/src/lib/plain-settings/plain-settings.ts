import { Component, computed } from '@angular/core';
import { FieldSettings } from '../field-settings';
import { OptionsSetting } from '../options-setting/options-setting';
import { UsageSettings } from '../usage-settings/usage-settings';

/** Types whose words a market can list. */
const OPTIONS: Readonly<
  Record<string, { readonly label: string; readonly help: string }>
> = {
  address: {
    label: 'Towns to filter by',
    help: 'Without any, people type a name',
  },
  certificate: {
    label: 'Certificates to choose from',
    help: 'Sellers can still add others',
  },
  composition: {
    label: 'What it can be made of',
    help: 'To filter by, and to suggest to sellers',
  },
  'single-choice': {
    label: 'Choices',
    help: 'In the order people see them',
  },
};

/** The settings of a type that has none of its own, apart from a list of words. */
@Component({
  selector: 'field-plain-settings',
  imports: [OptionsSetting, UsageSettings],
  template: `
    @if (options(); as options) {
      <field-options-setting
        [label]="options.label"
        [help]="options.help"
        [value]="settings().options"
        (changed)="choose($event)"
      />
    }
    <field-usage-settings [settings]="settings()" (changed)="change($event)" />
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class PlainSettings extends FieldSettings {
  protected readonly options = computed(() => OPTIONS[this.settings().type]);
}
