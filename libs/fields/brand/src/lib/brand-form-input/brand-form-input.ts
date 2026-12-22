import { Component, inject, input, output, signal } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Brand, readBrand } from '../brand';

/** Brand in the sell form. */
@Component({
  selector: 'field-brand-form-input',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      autocomplete="off"
      autocapitalize="words"
      [attr.list]="attribute().options ? listId : null"
      [attr.aria-label]="attribute().label | text"
      [required]="attribute().required ?? false"
      [value]="value()?.name ?? ''"
      (blur)="tidy()"
      (valueChange)="name.set($event); valueChange.emit(read($event))"
    />
    @if (attribute().options; as options) {
      <datalist [id]="listId">
        @for (option of options; track option) {
          <option [value]="option"></option>
        }
      </datalist>
    }
  `,
})
export class BrandFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Brand | undefined, unknown>(undefined, {
    transform: readBrand,
  });
  readonly valueChange = output<Brand | undefined>();

  protected readonly listId = inject(UniqueIds).next('field-brand');
  protected readonly read = readBrand;
  protected readonly name = signal('');

  /** "nordlicht" and "Nordlicht" would be two brands in the filter. */
  protected tidy(): void {
    const known = this.attribute().options?.find(
      (option) => option.toLowerCase() === this.name().trim().toLowerCase(),
    );
    if (known && known !== this.name()) this.valueChange.emit({ name: known });
  }
}
