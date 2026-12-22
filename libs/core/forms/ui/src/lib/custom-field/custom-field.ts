import { Directive } from '@angular/core';
import { FieldSchema } from '@marketplace/core/forms/util';

export interface CustomFieldContext {
  readonly $implicit: FieldSchema;
  readonly value: unknown;
  /** Hands the answer to the form. */
  readonly answer: (value: unknown) => void;
}

/**
 * Draws the fields of type `custom`:
 * `<ng-template coreCustomField let-field let-value="value" let-answer="answer">`.
 */
@Directive({ selector: 'ng-template[coreCustomField]' })
export class CustomField {
  static ngTemplateContextGuard(
    _: CustomField,
    context: unknown,
  ): context is CustomFieldContext {
    return true;
  }
}
