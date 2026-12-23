/** What is special about vehicles and staff, like ../entities/rules.mjs. */
export const FLEET_STAFF_RULES = {
  vehicle: {
    exports: ['isInspectionDue', 'vehicleProblem'],
    code: `
/** Within the next month, or already past. */
export function isInspectionDue({ inspectionDueAt }: Pick<Vehicle, 'inspectionDueAt'>, now = new Date()): boolean {
  return Date.parse(inspectionDueAt) - now.getTime() < 30 * 86_400_000;
}

export function vehicleProblem({ payload, kilometres }: Pick<Vehicle, 'payload' | 'kilometres'>): string | undefined {
  if (payload <= 0) return 'Say how much it carries';
  return kilometres < 0 ? 'A vehicle can’t have driven less than nothing' : undefined;
}`,
    tests: `
  it('is due for inspection a month ahead', () => {
    const now = new Date('2026-03-01T00:00:00Z');

    expect(isInspectionDue(create({ inspectionDueAt: '2026-03-20T00:00:00Z' }), now)).toBe(true);
    expect(isInspectionDue(create({ inspectionDueAt: '2026-06-01T00:00:00Z' }), now)).toBe(false);
  });

  it('carries something', () => {
    expect(vehicleProblem(create({ payload: 0 }))).toBe('Say how much it carries');
  });`,
  },

  route: {
    exports: ['routeProblem', 'routeProgress'],
    code: `
/** From 0 to 100, by the stops done. */
export function routeProgress({ stops }: Pick<Route, 'stops'>): number {
  return stops.length ? Math.round((stops.filter(({ done }) => done).length / stops.length) * 100) : 0;
}

export function routeProblem({ status, vehicleId, userId, stops }: Route): string | undefined {
  if (status !== 'driving' && status !== 'finished') return undefined;
  if (!vehicleId || !userId) return 'Say who drives which vehicle first';
  return status === 'finished' && stops.some(({ done }) => !done) ? 'There are stops left' : undefined;
}`,
    tests: `
  const stop = { address: '4 Mill Lane', task: 'deliver' as const, done: false };

  it('counts the stops done', () => {
    expect(routeProgress(create({ stops: [{ ...stop, done: true }, stop] }))).toBe(50);
    expect(routeProgress(create({ stops: [] }))).toBe(0);
  });

  it('needs a driver, and every stop before it is finished', () => {
    expect(routeProblem(create({ status: 'driving', userId: undefined }))).toBe('Say who drives which vehicle first');
    expect(routeProblem(create({ status: 'finished', vehicleId: 'demo:1', userId: 'demo:3', stops: [stop] }))).toBe('There are stops left');
  });`,
  },

  'delivery-area': {
    exports: ['deliveryAreaProblem', 'deliveryFeeFor'],
    code: `
/** What somebody pays for delivery when they buy for so much. */
export function deliveryFeeFor({ fee, freeFrom }: Pick<DeliveryArea, 'fee' | 'freeFrom'>, total: number): number {
  return freeFrom && total >= freeFrom.amount ? 0 : fee.amount;
}

export function deliveryAreaProblem({ postalCodes, fee }: Pick<DeliveryArea, 'postalCodes' | 'fee'>): string | undefined {
  if (!postalCodes.length) return 'Name at least one postal code';
  return fee.amount < 0 ? 'The fee can’t be negative' : undefined;
}`,
    tests: `
  it('delivers for free from a certain amount', () => {
    const area = create({ fee: { amount: 5, currency: 'EUR' }, freeFrom: { amount: 50, currency: 'EUR' } });

    expect(deliveryFeeFor(area, 49)).toBe(5);
    expect(deliveryFeeFor(area, 50)).toBe(0);
  });

  it('serves somewhere', () => {
    expect(deliveryAreaProblem(create({ postalCodes: [] }))).toBe('Name at least one postal code');
  });`,
  },

  till: {
    exports: ['tillDifference', 'tillProblem'],
    code: `
/** Too much is positive, missing money is negative. Nothing while nobody counted. */
export function tillDifference({ expected, counted }: Pick<Till, 'expected' | 'counted'>): number | undefined {
  return counted ? Math.round((counted.amount - expected.amount) * 100) / 100 : undefined;
}

export function tillProblem({ status, userId }: Pick<Till, 'status' | 'userId'>): string | undefined {
  return status === 'open' && !userId ? 'Say who is at the till' : undefined;
}`,
    tests: `
  const money = (amount: number) => ({ amount, currency: 'EUR' });

  it('says how much is missing', () => {
    expect(tillDifference(create({ expected: money(100), counted: money(97.5) }))).toBe(-2.5);
    expect(tillDifference(create({ counted: undefined }))).toBeUndefined();
  });

  it('is only open with somebody at it', () => {
    expect(tillProblem(create({ status: 'open', userId: undefined }))).toBe('Say who is at the till');
  });`,
  },

  shift: {
    exports: ['shiftHours', 'shiftProblem', 'shiftsOverlap'],
    code: `
const HOUR = 3_600_000;
const LONGEST = 10;

type Times = Pick<Shift, 'startsAt' | 'endsAt'>;
const lengthOf = ({ startsAt, endsAt }: Times) => (Date.parse(endsAt) - Date.parse(startsAt)) / HOUR;

/** Without the break. */
export function shiftHours(shift: Times & Pick<Shift, 'breakMinutes'>): number {
  return Math.round((lengthOf(shift) - shift.breakMinutes / 60) * 100) / 100;
}

/** One that starts when the other ends is fine. */
export function shiftsOverlap(one: Times, other: Times): boolean {
  return Date.parse(one.startsAt) < Date.parse(other.endsAt) && Date.parse(other.startsAt) < Date.parse(one.endsAt);
}

/**
 * Why it can't be like this.
 *
 * @param others the other shifts we know, of anybody
 */
export function shiftProblem(shift: Shift, others: readonly Shift[] = []): string | undefined {
  const { id, status, userId, breakMinutes } = shift;
  if (lengthOf(shift) <= 0) return 'It can’t end before it starts';
  if (shiftHours(shift) > LONGEST) return 'Nobody works more than ten hours a day';
  if (lengthOf(shift) > 6 && breakMinutes < 30) return 'More than six hours need a break of 30 minutes';
  if (['planned', 'confirmed', 'offered', 'done'].includes(status) && !userId) return 'Say who works first';
  if (status === 'cancelled') return undefined;
  const isTaken = others.some(
    (other) =>
      other.id !== id && other.userId === userId && other.status !== 'cancelled' && shiftsOverlap(shift, other),
  );
  return userId && isTaken ? 'They already work at that time' : undefined;
}`,
    tests: `
  const at = (hour: number) => \`2026-03-09T\${String(hour).padStart(2, '0')}:00:00Z\`;
  const early = create({ status: 'planned', userId: 'demo:66', startsAt: at(6), endsAt: at(14), breakMinutes: 30 });

  it('can’t be at the same time as another one of the same person', () => {
    const late = { ...early, id: 'demo:2', startsAt: at(13), endsAt: at(20) };

    expect(shiftProblem(late, [early])).toBe('They already work at that time');
    expect(shiftProblem({ ...late, startsAt: at(14) }, [early])).toBeUndefined();
    expect(shiftProblem(late, [{ ...early, status: 'cancelled' }])).toBeUndefined();
  });

  it('has a break and an end', () => {
    expect(shiftHours(early)).toBe(7.5);
    expect(shiftProblem({ ...early, breakMinutes: 15 })).toBe('More than six hours need a break of 30 minutes');
    expect(shiftProblem({ ...early, endsAt: at(5) })).toBe('It can’t end before it starts');
  });`,
  },

  'time-entry': {
    exports: ['timeEntryProblem', 'workedHours'],
    code: `
type Clocked = Pick<TimeEntry, 'startedAt' | 'endedAt' | 'breakMinutes'>;

/** Without the break, and nothing while still running. */
export function workedHours({ startedAt, endedAt, breakMinutes }: Clocked): number {
  if (!endedAt) return 0;
  const hours = (Date.parse(endedAt) - Date.parse(startedAt)) / 3_600_000 - breakMinutes / 60;
  return Math.max(0, Math.round(hours * 100) / 100);
}

export function timeEntryProblem({ status, startedAt, endedAt }: TimeEntry): string | undefined {
  if (endedAt && Date.parse(endedAt) < Date.parse(startedAt)) return 'It can’t end before it starts';
  return status !== 'running' && !endedAt ? 'Say when it ended' : undefined;
}`,
    tests: `
  const startedAt = '2026-03-09T08:00:00Z';

  it('counts the hours without the break', () => {
    expect(workedHours(create({ startedAt, endedAt: '2026-03-09T16:00:00Z', breakMinutes: 30 }))).toBe(7.5);
    expect(workedHours(create({ endedAt: undefined }))).toBe(0);
  });

  it('needs an end once it stopped running', () => {
    expect(timeEntryProblem(create({ status: 'recorded', endedAt: undefined }))).toBe('Say when it ended');
  });`,
  },

  absence: {
    exports: ['absenceDays', 'absenceProblem'],
    code: `
type Away = Pick<Absence, 'from' | 'until' | 'halfDay'>;

/** Working days, both ends included. */
export function absenceDays({ from, until, halfDay }: Away): number {
  let days = 0;
  for (const day = new Date(from.slice(0, 10)); day.toISOString() <= until; day.setUTCDate(day.getUTCDate() + 1)) {
    if (day.getUTCDay() % 6 !== 0) days++;
  }
  return halfDay && days > 0 ? days - 0.5 : days;
}

export function absenceProblem({ from, until, userId, standInId }: Absence): string | undefined {
  if (until.slice(0, 10) < from.slice(0, 10)) return 'The last day can’t be before the first';
  return standInId === userId ? 'Somebody else has to stand in' : undefined;
}`,
    tests: `
  it('counts working days only', () => {
    // A Friday to the Monday after it.
    const away = create({ from: '2026-03-06T09:00:00Z', until: '2026-03-09T09:00:00Z', halfDay: false });

    expect(absenceDays(away)).toBe(2);
    expect(absenceDays({ ...away, halfDay: true })).toBe(1.5);
  });

  it('needs somebody else to stand in', () => {
    expect(absenceProblem(create({ userId: 'demo:3', standInId: 'demo:3' }))).toBe('Somebody else has to stand in');
  });`,
  },

  training: {
    exports: ['isTrainingLapsed', 'trainingProblem'],
    code: `
/** Passed so long ago that it has to be done again. */
export function isTrainingLapsed({ passedAt, validMonths }: Pick<Training, 'passedAt' | 'validMonths'>, now = new Date()): boolean {
  if (!passedAt) return false;
  const until = new Date(passedAt);
  until.setUTCMonth(until.getUTCMonth() + validMonths);
  return until.getTime() < now.getTime();
}

export function trainingProblem({ status, passedAt }: Pick<Training, 'status' | 'passedAt'>): string | undefined {
  return status === 'passed' && !passedAt ? 'Say when it was passed' : undefined;
}`,
    tests: `
  it('lapses after its months', () => {
    const training = create({ passedAt: '2025-01-10T00:00:00Z', validMonths: 12 });

    expect(isTrainingLapsed(training, new Date('2026-02-01T00:00:00Z'))).toBe(true);
    expect(isTrainingLapsed(training, new Date('2025-12-01T00:00:00Z'))).toBe(false);
  });

  it('knows when it was passed', () => {
    expect(trainingProblem(create({ status: 'passed', passedAt: undefined }))).toBe('Say when it was passed');
  });`,
  },

  repair: {
    exports: ['isRepairLate', 'repairProblem'],
    code: `
export function isRepairLate(repair: Pick<Repair, 'status' | 'promisedAt'>, now = new Date()): boolean {
  return ['received', 'diagnosed', 'working'].includes(repair.status) && Date.parse(repair.promisedAt) < now.getTime();
}

export function repairProblem({ status, diagnosis, warranty, cost }: Repair): string | undefined {
  if (status !== 'received' && status !== 'cancelled' && !diagnosis) return 'Say what was found first';
  return warranty && cost && cost.amount > 0 ? 'Under warranty nobody pays' : undefined;
}`,
    tests: `
  it('is late only while it is not ready', () => {
    const later = new Date('2026-04-01T00:00:00Z');

    expect(isRepairLate(create({ status: 'working' }), later)).toBe(true);
    expect(isRepairLate(create({ status: 'ready' }), later)).toBe(false);
  });

  it('is free under warranty', () => {
    const paid = create({ warranty: true, cost: { amount: 20, currency: 'EUR' } });

    expect(repairProblem(paid)).toBe('Under warranty nobody pays');
  });`,
  },

  course: {
    exports: ['courseMinutes', 'courseProblem'],
    code: `
export function courseMinutes({ lessons }: Pick<Course, 'lessons'>): number {
  return lessons.reduce((total, { minutes }) => total + minutes, 0);
}

export function courseProblem({ status, lessons }: Pick<Course, 'status' | 'lessons'>): string | undefined {
  return status === 'published' && !lessons.length ? 'Add a lesson before you publish' : undefined;
}`,
    tests: `
  it('adds up its lessons', () => {
    expect(courseMinutes(create({ lessons: [{ title: 'One', minutes: 5 }, { title: 'Two', minutes: 7 }] }))).toBe(12);
  });

  it('is not published empty', () => {
    expect(courseProblem(create({ status: 'published', lessons: [] }))).toBe('Add a lesson before you publish');
  });`,
  },

  'course-progress': {
    exports: ['courseProgressPercent', 'courseProgressProblem'],
    code: `
/** From 0 to 100. */
export function courseProgressPercent({ lessonsDone, lessons }: Pick<CourseProgress, 'lessonsDone' | 'lessons'>): number {
  return lessons > 0 ? Math.round((Math.min(lessonsDone, lessons) / lessons) * 100) : 0;
}

export function courseProgressProblem({ status, lessonsDone, lessons }: CourseProgress): string | undefined {
  if (lessonsDone > lessons) return 'There are not that many lessons';
  return status === 'finished' && lessonsDone < lessons ? 'There are lessons left' : undefined;
}`,
    tests: `
  it('says how far somebody is', () => {
    expect(courseProgressPercent(create({ lessonsDone: 3, lessons: 8 }))).toBe(38);
  });

  it('is only finished after the last lesson', () => {
    expect(courseProgressProblem(create({ status: 'finished', lessonsDone: 3, lessons: 8 }))).toBe('There are lessons left');
  });`,
  },

  'live-show': {
    exports: ['isLiveShowSoon', 'liveShowProblem'],
    code: `
/** Announced, and starting within a day. */
export function isLiveShowSoon({ status, startsAt }: Pick<LiveShow, 'status' | 'startsAt'>, now = new Date()): boolean {
  const wait = Date.parse(startsAt) - now.getTime();
  return status === 'scheduled' && wait > 0 && wait < 86_400_000;
}

export function liveShowProblem({ minutes }: Pick<LiveShow, 'minutes'>): string | undefined {
  return minutes > 0 && minutes <= 240 ? undefined : 'A show takes between a minute and four hours';
}`,
    tests: `
  it('is soon within a day', () => {
    const show = create({ status: 'scheduled', startsAt: '2026-03-09T12:00:00Z' });

    expect(isLiveShowSoon(show, new Date('2026-03-09T00:00:00Z'))).toBe(true);
    expect(isLiveShowSoon(show, new Date('2026-03-07T00:00:00Z'))).toBe(false);
  });

  it('has an end', () => {
    expect(liveShowProblem(create({ minutes: 300 }))).toBe('A show takes between a minute and four hours');
  });`,
  },
};
