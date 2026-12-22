import { Request, Router } from 'express';
import {
  BreakdownPart,
  DateRange,
  MetricReport,
  countDays,
  daysIn,
  previousRange,
} from '@marketplace/core/reporting/util';
import { HttpError } from '../http/http-error';
import { queryText } from '../http/read';
import { Visitor, requireSignedIn } from '../session/visitor';
import { madeUpNumber } from './made-up-number';

const LONGEST_RANGE = 731;
/** Areas whose people work with numbers. */
const AREAS = ['insights', 'analytics', 'selling', 'earnings', 'advertising'];
const NAME = /^[a-z][a-z0-9-]{0,60}$/;

const PARTS: Readonly<Record<string, readonly string[]>> = {
  country: ['Germany', 'Spain', 'Austria', 'Switzerland', 'Italy', 'France'],
  device: ['Phone', 'Desktop', 'Tablet'],
  source: ['Search engines', 'Direct', 'Newsletter', 'Social media', 'Ads'],
};
const OTHER_PARTS = ['First', 'Second', 'Third', 'Fourth', 'Fifth'];

/**
 * `GET /api/reports/:metric` and `/api/reports/:metric/by/:part`. The numbers
 * are made up, and the same every time somebody asks.
 */
export function reportRoutes(
  visitorOf: (request: Request) => Visitor,
  marketOf: (request: Request) => string | undefined,
): Router {
  const routes = Router();

  routes.use((request, _response, next) => {
    const { user } = requireSignedIn(visitorOf(request));
    if (!user.permissions.some((one) => AREAS.includes(one.split('.')[0]))) {
      throw new HttpError(403, "You don't have access to these numbers");
    }
    next();
  });

  routes.get('/:metric', (request, response) => {
    const { metric, range, about } = read(request);
    const days = daysIn(range).map((day) => perDay(metric, about, day));
    const report: MetricReport = {
      metric,
      range,
      days,
      value: sum(days),
      before: sum(
        daysIn(previousRange(range)).map((day) => perDay(metric, about, day)),
      ),
    };
    response.json(report);
  });

  routes.get('/:metric/by/:part', (request, response) => {
    const { metric, range, about } = read(request);
    const { part } = request.params;
    if (!NAME.test(part)) throw new HttpError(404, 'There is no such report');
    const total = sum(daysIn(range).map((day) => perDay(metric, about, day)));
    const parts: BreakdownPart[] = (PARTS[part] ?? OTHER_PARTS).map(
      (label, index) => {
        const share = 0.45 * 0.6 ** index;
        const change = madeUpNumber(`${metric} ${label} ${about}`, 0.8, 1.2);
        return {
          label,
          value: Math.round(total * share),
          before: Math.round(total * share * change),
        };
      },
    );
    response.json(parts);
  });

  return routes;

  function read(request: Request) {
    const { metric } = request.params;
    if (!NAME.test(metric)) throw new HttpError(404, 'There is no such report');
    const { from, to, ...scope } = request.query;
    const range = { from: queryText(from), to: queryText(to) };
    if (!isRange(range)) throw new HttpError(400, 'Choose another period');
    const about = `${marketOf(request)} ${JSON.stringify(scope)}`;
    return { metric, range, about };
  }
}

/** A slow wave with quieter weekends, so a chart looks like one. */
function perDay(metric: string, about: string, day: string): number {
  const date = new Date(day);
  const level = madeUpNumber(`${metric} ${about}`, 40, 400);
  const wave = 1 + 0.2 * Math.sin(date.getTime() / 86_400_000 / 9);
  const weekend = [0, 6].includes(date.getUTCDay()) ? 0.7 : 1;
  const noise = madeUpNumber(`${metric} ${about} ${day}`, 0.85, 1.15);
  return Math.round(level * wave * weekend * noise);
}

function isRange({ from, to }: DateRange): boolean {
  const areDays = [from, to].every(
    (day) => /^\d{4}-\d{2}-\d{2}$/.test(day) && !Number.isNaN(Date.parse(day)),
  );
  const days = areDays ? countDays({ from, to }) : 0;
  return days > 0 && days <= LONGEST_RANGE;
}

function sum(numbers: readonly number[]): number {
  return numbers.reduce((total, one) => total + one, 0);
}
