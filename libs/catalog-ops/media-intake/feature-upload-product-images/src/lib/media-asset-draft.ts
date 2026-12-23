import { Answers, FormValues } from '@marketplace/core/forms/util';
import { MediaAssetDraft } from '@marketplace/entities/media-asset/model';

/** What the page knows without asking. */
export interface MediaAssetStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function mediaAssetDraftFrom(
  values: FormValues,
  from: MediaAssetStart,
): MediaAssetDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    kind: answers.choice('kind', 'image'),
    alt: answers.has('alt') ? answers.text('alt') : undefined,
    credit: answers.has('credit') ? answers.text('credit') : undefined,
    folder: answers.text('folder'),
    tags: answers.list('tags'),
    bytes: answers.number('bytes'),
    clipStart: answers.has('clipStart')
      ? answers.number('clipStart')
      : undefined,
    clipEnd: answers.has('clipEnd') ? answers.number('clipEnd') : undefined,
    ownerId: from.personId,
  };
}
