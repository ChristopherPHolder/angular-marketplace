import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

type FilterKind = NonNullable<AttributeDefinition['filter']>;

/** What people can filter a type by. The others have a list to choose from. */
const FILTERS: Readonly<Record<string, FilterKind>> = {
  date: 'range',
  'date-range': 'range',
  dimensions: 'range',
  duration: 'range',
  measurement: 'range',
  number: 'range',
  'number-range': 'range',
  price: 'range',
  rating: 'range',
  time: 'range',
  audio: 'yes-no',
  'email-address': 'yes-no',
  file: 'yes-no',
  image: 'yes-no',
  link: 'yes-no',
  'phone-number': 'yes-no',
  table: 'yes-no',
  video: 'yes-no',
  'yes-or-no': 'yes-no',
};

/** Where an attribute is asked for, shown and used. */
@Component({
  selector: 'field-usage-settings',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      labelFirst
      [checked]="settings().required ?? false"
      (checkedChange)="changed.emit({ required: $event })"
    >
      {{ 'Sellers have to fill it in' | text }}
    </ds-switch>
    <ds-switch
      labelFirst
      [checked]="settings().onCard ?? false"
      (checkedChange)="changed.emit({ onCard: $event })"
    >
      {{ 'Show it on cards' | text }}
    </ds-switch>
    <ds-switch
      labelFirst
      [checked]="!!settings().filter"
      (checkedChange)="changed.emit({ filter: $event ? kind() : undefined })"
    >
      {{ 'Let people filter by it' | text }}
    </ds-switch>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class UsageSettings {
  readonly settings = input.required<AttributeDefinition>();
  /** For types whose filter depends on their other settings. */
  readonly filter = input<FilterKind>();
  readonly changed = output<Partial<AttributeDefinition>>();

  protected readonly kind = computed(
    () => this.filter() ?? FILTERS[this.settings().type] ?? 'list',
  );
}
