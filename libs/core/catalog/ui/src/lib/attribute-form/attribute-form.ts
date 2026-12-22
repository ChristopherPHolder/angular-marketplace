import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { AttributeValues, formSchemaOf } from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { CustomField, SchemaForm } from '@marketplace/core/forms/ui';
import { FieldProblem } from '@marketplace/core/forms/util';
import { Field } from '../field/field';

/** Asks everything about a listing of this type, for the sell form. */
@Component({
  selector: 'core-attribute-form',
  imports: [CustomField, Field, SchemaForm],
  template: `
    <core-schema-form
      [schema]="schema()"
      [value]="values()"
      [submitLabel]="submitLabel()"
      [problems]="problems()"
      [busy]="busy()"
      (valueChange)="valuesChange.emit($event)"
      (submitted)="submitted.emit($event)"
    >
      <ng-template
        coreCustomField
        let-field
        let-value="value"
        let-answer="answer"
      >
        @if (attributes().get(field.name); as attribute) {
          <core-field
            surface="form-input"
            [attribute]="attribute"
            [value]="value"
            (valueChange)="answer($event)"
          />
        }
      </ng-template>
    </core-schema-form>
  `,
})
export class AttributeForm {
  readonly type = input.required<ListingType>();
  readonly values = input<AttributeValues>({});
  readonly submitLabel = input.required<string>();
  readonly problems = input<readonly FieldProblem[]>([]);
  readonly busy = input(false, { transform: booleanAttribute });

  readonly valuesChange = output<AttributeValues>();
  readonly submitted = output<AttributeValues>();

  protected readonly schema = computed(() => formSchemaOf(this.type()));
  protected readonly attributes = computed(
    () => new Map(this.type().attributes.map((one) => [one.name, one])),
  );
}
