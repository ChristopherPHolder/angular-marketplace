import { Answers, FormValues } from '@marketplace/core/forms/util';
import { TaskDraft } from '@marketplace/entities/task/model';

/** What the page knows without asking. */
export interface TaskStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function taskDraftFrom(values: FormValues, from: TaskStart): TaskDraft {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    kind: answers.choice('kind', 'approve'),
    note: answers.has('note') ? answers.text('note') : undefined,
    priority: answers.choice('priority', 'low'),
    aboutKind: answers.has('aboutKind')
      ? answers.choice('aboutKind', 'order')
      : undefined,
    aboutId: answers.has('aboutId') ? answers.text('aboutId') : undefined,
    dueAt: answers.day('dueAt'),
    createdById: from.personId,
    steps: [],
  };
}
