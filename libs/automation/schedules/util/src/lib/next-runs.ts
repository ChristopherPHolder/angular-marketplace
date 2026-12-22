import type { Phrase } from '@marketplace/core/localization/util';
import { Schedule } from './schedule';
import {
  Day,
  addDays,
  dayFrom,
  daysBetween,
  daysInMonth,
  momentOf,
  wallTime,
  weekdayOf,
} from './zoned-time';

/** Two years: whatever hasn't happened by then never will. */
const FAR = 731;
const HOUR = 3_600_000;

/** When it starts next, soonest first. Never at the moment itself, so nothing starts twice. */
export function nextRuns(
  schedule: Schedule,
  after: Date,
  count = 1,
): readonly Date[] {
  return schedule.every === 'hour'
    ? everyHour(schedule, after, count)
    : onDays(schedule, after, count);
}

function everyHour(
  { interval, at, weekend, timeZone, from }: Schedule,
  after: Date,
  count: number,
): readonly Date[] {
  const minute = Number(at.slice(3));
  const start = momentOf(dayFrom(from), 0, minute, timeZone).getTime();
  const step = interval * HOUR;
  const rounds = Math.max(0, Math.floor((after.getTime() - start) / step) + 1);
  const found: Date[] = [];
  for (let time = start + rounds * step; found.length < count; time += step) {
    const date = new Date(time);
    if (time > after.getTime() + FAR * 24 * HOUR) break;
    // An hour that falls on a weekend can't wait until Monday: by then there is another one.
    if (weekend === 'run' || weekdayOf(wallTime(date, timeZone)) < 6)
      found.push(date);
  }
  return found;
}

function onDays(
  schedule: Schedule,
  after: Date,
  count: number,
): readonly Date[] {
  const [hour, minute] = schedule.at.split(':').map(Number);
  const today = wallTime(after, schedule.timeZone);
  const found = new Map<number, Date>();
  // A few days back: something planned for Saturday can still be ahead on Monday.
  for (let away = -2; away <= FAR && found.size < count; away++) {
    const planned = addDays(today, away);
    if (!isPlanned(schedule, planned)) continue;
    const day = movedFrom(planned, schedule.weekend);
    if (!day) continue;
    const moment = momentOf(day, hour, minute, schedule.timeZone);
    if (moment > after) found.set(moment.getTime(), moment);
  }
  return [...found.values()].sort(
    (one, other) => one.getTime() - other.getTime(),
  );
}

function isPlanned(
  { every, interval, days, dayOfMonth, from }: Schedule,
  day: Day,
): boolean {
  const start = dayFrom(from);
  const since = daysBetween(start, day);
  if (since < 0) return false;
  if (every === 'day') return since % interval === 0;
  if (every === 'week') {
    const weeks = Math.floor((since + weekdayOf(start) - 1) / 7);
    return days.includes(weekdayOf(day)) && weeks % interval === 0;
  }
  const months = (day.year - start.year) * 12 + day.month - start.month;
  const last = daysInMonth(day.year, day.month);
  return day.day === Math.min(dayOfMonth, last) && months % interval === 0;
}

function movedFrom(day: Day, weekend: Schedule['weekend']): Day | undefined {
  const weekday = weekdayOf(day);
  if (weekend === 'run' || weekday < 6) return day;
  return weekend === 'monday' ? addDays(day, 8 - weekday) : undefined;
}

/** How often, as one text. When exactly is for `nextRuns()` to show. */
export function describeSchedule({
  every,
  interval,
  at,
  days,
  dayOfMonth,
}: Schedule): Phrase {
  const values = { count: interval, time: at };
  switch (every) {
    case 'hour':
      return interval === 1
        ? {
            text: 'Every hour, at minute {minute}',
            values: { minute: at.slice(3) },
          }
        : { text: 'Every {count} hours', values };
    case 'day':
      return {
        text:
          interval === 1
            ? 'Every day at {time}'
            : 'Every {count} days at {time}',
        values,
      };
    case 'week': {
      if (interval === 1 && days.join() === '1,2,3,4,5')
        return { text: 'On weekdays at {time}', values };
      const about = {
        ...values,
        days: days.length,
        day: WEEKDAYS[days[0] - 1],
      };
      if (days.length > 1) {
        return {
          text:
            interval === 1
              ? 'On {days} days a week at {time}'
              : 'On {days} days every {count} weeks at {time}',
          values: about,
        };
      }
      return {
        text:
          interval === 1
            ? 'Every {day} at {time}'
            : '{day} every {count} weeks at {time}',
        values: about,
      };
    }
    case 'month':
      return {
        text:
          interval === 1
            ? 'On day {day} of the month at {time}'
            : 'On day {day} every {count} months at {time}',
        values: { ...values, day: dayOfMonth },
      };
  }
}

export const WEEKDAYS: readonly string[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
