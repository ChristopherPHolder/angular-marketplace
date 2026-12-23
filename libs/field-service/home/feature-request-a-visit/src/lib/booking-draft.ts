import { Answers, FormValues } from '@marketplace/core/forms/util';
import { BookingDraft } from '@marketplace/entities/booking/model';

/** What the page knows without asking. */
export interface BookingStart {
  readonly listingId: string;
  /** Who fills it in. */
  readonly personId: string;
  readonly currency: string;
}

/** Turns the answers into something the backend takes. */
export function bookingDraftFrom(
  values: FormValues,
  from: BookingStart,
): BookingDraft {
  const answers = new Answers(values);
  return {
    startsAt: answers.day('startsAt'),
    people: answers.number('people'),
    place: answers.text('place'),
    note: answers.has('note') ? answers.text('note') : undefined,
    listingId: from.listingId,
    guestId: from.personId,
    kind: 'viewing',
    endsAt: inDays(7),
  };
}

const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
