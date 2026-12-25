import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { FormRepository } from '@marketplace/entities/form/data-access';
import { Form, FormDraft, FORM_KIND } from '@marketplace/entities/form/model';
import { formMother } from './form.mother';

/** Keeps forms in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class FormRepositoryFake extends KindRepositoryFake<Form, FormDraft> {
  readonly kind = FORM_KIND;
  protected readonly mother = formMother;
}

export function provideFormRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    FormRepositoryFake,
    { provide: FormRepository, useExisting: FormRepositoryFake },
  ]);
}
