/** What is left until something ends. Never less than nothing. */
export interface TimeUntil {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly milliseconds: number;
}

const MINUTE = 60_000;

export function timeUntil(end: string | undefined, now: number): TimeUntil {
  const milliseconds = Math.max(0, end ? Date.parse(end) - now : 0);
  const minutes = Math.floor(milliseconds / MINUTE);
  return {
    days: Math.floor(minutes / 1440),
    hours: Math.floor(minutes / 60) % 24,
    minutes: minutes % 60,
    milliseconds,
  };
}
