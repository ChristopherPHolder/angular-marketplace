import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft, FORM_KIND } from '@marketplace/entities/form/model';

/** The forms of the current market, from our own backend. */
@Service()
export class FormRepository extends KindRepository<Form, FormDraft> {
  readonly kind = FORM_KIND;
}
