import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';

/** Better than its name, where people say it differently. */
const LABELS: ReadonlyMap<string, string> = new Map([
  ['audio', 'Only with something to listen to'],
  ['email-address', 'Only sellers with an email address'],
  ['image', 'Only with a picture'],
  ['link', 'Only with a link'],
  ['phone-number', 'Only sellers you can call'],
  ['video', 'Only with a video'],
]);

/** Beside the search results, for types where only one thing matters: whether there is one. */
@Component({
  selector: 'field-only-with-filter',
  imports: [Switch, TextPipe],
  template: `
    <ds-switch
      [checked]="value()"
      (checkedChange)="valueChange.emit($event || undefined)"
    >
      {{ label() | text: { name: (attribute().label | text) } }}
    </ds-switch>
  `,
})
export class OnlyWithFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<boolean, unknown>(false, {
    transform: (value) => value === true,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly label = computed(
    () => LABELS.get(this.attribute().type) ?? 'Only with {name}',
  );
}
