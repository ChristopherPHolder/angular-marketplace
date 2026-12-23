import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RoleDraft } from '@marketplace/entities/role/model';

/** What the page knows without asking. */
export interface RoleStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function roleDraftFrom(values: FormValues, from: RoleStart): RoleDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    permissions: answers.list('permissions'),
    sensitive: answers.isYes('sensitive'),
    memberIds: [],
    ownerId: from.personId,
  };
}
