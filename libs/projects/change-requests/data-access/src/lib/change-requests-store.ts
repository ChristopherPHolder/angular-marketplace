import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Form, FormDraft } from '@marketplace/entities/form/model';
import {
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { ProjectLoader } from '@marketplace/entities/project/data-access';

/** Asking to change what was agreed. */
@Service()
export class ChangeRequestsStore extends KindStore<Form, FormDraft> {
  protected readonly domain = 'projects/change-requests';
  protected readonly loader = inject(FormLoader);
  protected readonly repository = inject(FormRepository);
  protected override readonly moves = ['open', 'closed', 'archived'] as const;
  readonly projects = moreOf(ProjectLoader);
  readonly project = oneOf(ProjectLoader);
}
