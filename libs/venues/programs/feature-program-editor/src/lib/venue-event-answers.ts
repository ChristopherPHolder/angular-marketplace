import { Answers, FormValues } from '@marketplace/core/forms/util';
import {
  VenueEvent,
  VenueEventDraft,
} from '@marketplace/entities/venue-event/model';

/** What a form about event starts with. */
export function venueEventAnswers(venueEvent: VenueEvent): FormValues {
  return {
    title: venueEvent.title,
    subtitle: venueEvent.subtitle,
    kind: venueEvent.kind,
    description: venueEvent.description,
    doorsAt: venueEvent.doorsAt?.slice(0, 10),
    startsAt: venueEvent.startsAt.slice(0, 10),
    endsAt: venueEvent.endsAt.slice(0, 10),
    fromAge: venueEvent.fromAge,
    ticketsEach: venueEvent.ticketsEach,
    resaleLimit: venueEvent.resaleLimit,
  };
}

/** The other way around. What nobody is asked stays as it is. */
export function venueEventChangesFrom(
  values: FormValues,
): Partial<VenueEventDraft> {
  const answers = new Answers(values);
  return {
    title: answers.text('title'),
    subtitle: answers.has('subtitle') ? answers.text('subtitle') : undefined,
    kind: answers.choice('kind', 'concert'),
    description: answers.has('description')
      ? answers.text('description')
      : undefined,
    doorsAt: answers.has('doorsAt') ? answers.text('doorsAt') : undefined,
    startsAt: answers.day('startsAt'),
    endsAt: answers.day('endsAt'),
    fromAge: answers.has('fromAge') ? answers.number('fromAge') : undefined,
    ticketsEach: answers.number('ticketsEach'),
    resaleLimit: answers.number('resaleLimit'),
  };
}
