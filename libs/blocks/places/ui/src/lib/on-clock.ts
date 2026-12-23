/** `09:30` as a moment, to write it the way people do in the language of the market. */
export const onClock = (time: string) => `1970-01-01T${time}:00Z`;

/** A day that is a Monday for 1 and a Sunday for 7. */
export const onWeekday = (weekday: number) => `2024-01-0${weekday}T00:00:00Z`;
