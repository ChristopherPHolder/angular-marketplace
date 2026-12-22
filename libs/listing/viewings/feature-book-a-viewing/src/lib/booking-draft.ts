import { FormValues } from '@marketplace/core/forms/util';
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
  answers: FormValues,
  from: BookingStart,
): BookingDraft {
  return {
    startsAt: dayIn(answers['startsAt']),
    people: numberIn(answers['people']),
    place: textIn(answers['place']),
    note: answers['note'] ? textIn(answers['note']) : undefined,
    listingId: from.listingId,
    guestId: from.personId,
    kind: 'viewing',
    endsAt: inDays(7),
  };
}

const textIn = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';
const numberIn = (value: unknown) => Number(value) || 0;
/** Days come without a time. Without a day, it is today. */
const dayIn = (value: unknown) =>
  textIn(value) || new Date().toISOString().slice(0, 10);
const inDays = (days: number) =>
  new Date(Date.now() + days * 86_400_000).toISOString();
