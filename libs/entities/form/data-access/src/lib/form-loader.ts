import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Form } from '@marketplace/entities/form/model';
import { FormRepository } from './form-repository';

/** Loads forms for a page, and follows what is asked for. */
@Service()
export class FormLoader extends KindLoader<Form> {
  protected readonly repository = inject(FormRepository);
}
