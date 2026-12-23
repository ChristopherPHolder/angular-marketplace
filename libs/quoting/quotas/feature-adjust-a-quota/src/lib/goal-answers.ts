import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Goal, GoalDraft } from '@marketplace/entities/goal/model';

/** What a form about goal starts with. */
export function goalAnswers(goal: Goal): FormValues {
  return {
    title: goal.title,
    measure: goal.measure,
    target: goal.target,
    current: goal.current,
    dueAt: goal.dueAt.slice(0, 10),
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function goalChangesFrom(values: FormValues): Partial<GoalDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    measure: answers.text('measure'),
    target: answers.number('target'),
    current: answers.number('current'),
    dueAt: answers.day('dueAt'),
  };
}
