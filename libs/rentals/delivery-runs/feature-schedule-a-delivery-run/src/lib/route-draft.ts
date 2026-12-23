import { Answers, FormValues } from '@marketplace/core/forms/util';
import { RouteDraft } from '@marketplace/entities/route/model';

/** What the page knows without asking. */
export interface RouteStart {
  /** Who fills it in. */
  readonly personId: string;
}

/** Turns the answers into something the backend takes. */
export function routeDraftFrom(
  values: FormValues,
  from: RouteStart,
): RouteDraft {
  const answers = new Answers(values);
  return {
    name: answers.text('name'),
    startsAt: answers.day('startsAt'),
    distance: answers.number('distance'),
    stops: [],
  };
}
