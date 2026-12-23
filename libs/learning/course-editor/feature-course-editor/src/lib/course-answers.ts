import { Answers, FormValues } from '@marketplace/core/forms/util';
import { Course, CourseDraft } from '@marketplace/entities/course/model';

/** What a form about course starts with. */
export function courseAnswers(course: Course): FormValues {
  return {
    title: course.title,
    summary: course.summary,
    level: course.level,
    price: course.price.amount,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function courseChangesFrom(
  values: FormValues,
  currency: string,
): Partial<CourseDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    summary: answers.text('summary'),
    level: answers.choice('level', 'starter'),
    price: answers.money('price', currency),
  };
}
