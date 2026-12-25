import { Component, input, output, signal } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Switch } from '@marketplace/design-system/switch';
import { Choices, readChosen } from '@marketplace/fields/shared';

/** Beside the search results: certain certificates, or any at all when the market lists none. */
@Component({
  selector: 'field-certificate-filter',
  imports: [Choices, Switch, TextPipe],
  template: `
    @if (attribute().options?.length) {
      <field-choices
        [label]="attribute().label"
        [options]="attribute().options"
        [value]="value()"
        (chosen)="valueChange.emit($event)"
      />
    } @else {
      <ds-switch
        [checked]="any()"
        (checkedChange)="valueChange.emit($event || undefined)"
        >{{ 'Only with a certificate' | text }}</ds-switch
      >
    }
  `,
})
export class CertificateFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly any = signal(false);
}
