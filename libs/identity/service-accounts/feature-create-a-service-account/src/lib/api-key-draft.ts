import { Answers, FormValues } from '@marketplace/core/forms/util';
import { ApiKeyDraft } from '@marketplace/entities/api-key/model';

/** What the page knows without asking. */
export interface ApiKeyStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function apiKeyDraftFrom(
  values: FormValues,
  from: ApiKeyStart,
): ApiKeyDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    mode: answers.choice('mode', 'test'),
    scopes: answers.list('scopes'),
    addresses: answers.list('addresses'),
    requestsPerMinute: answers.number('requestsPerMinute'),
    expiresAt: answers.has('expiresAt') ? answers.text('expiresAt') : undefined,
    ownerId: from.personId,
  };
}
