export interface CalendarEntry {
  readonly title: string;
  readonly text?: string;
  readonly startsAt: string;
  /** An hour after it started when nobody knows. */
  readonly endsAt?: string;
  readonly place?: string;
  /** Where one can read more. */
  readonly address?: string;
}

/** An `.ics` file, which every calendar can read. */
export function calendarFile({
  title,
  text,
  startsAt,
  endsAt = new Date(Date.parse(startsAt) + 3_600_000).toISOString(),
  place,
  address,
}: CalendarEntry): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Marketplace//Calendar//EN',
    'BEGIN:VEVENT',
    // The same entry again takes the place of the first one.
    `UID:${stamp(startsAt)}-${encodeURIComponent(title)}`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(startsAt)}`,
    `DTEND:${stamp(endsAt)}`,
    `SUMMARY:${escaped(title)}`,
    text && `DESCRIPTION:${escaped(text)}`,
    place && `LOCATION:${escaped(place)}`,
    address && `URL:${address}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines
    .filter((line) => !!line)
    .map((line) => folded(String(line)))
    .join('\r\n');
}

/** `2026-05-20T18:00:00Z` is written `20260520T180000Z` there. */
const stamp = (date: string) =>
  new Date(date).toISOString().replace(/[-:]|\.\d+/g, '');

const escaped = (words: string) =>
  words.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');

/** No line may be longer than 75 bytes. The next one starts with a space then. */
const folded = (line: string) =>
  line.replace(/[\s\S]{18}(?=[\s\S])/gu, '$&\r\n ');
