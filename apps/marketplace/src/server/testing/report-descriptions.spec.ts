import { Route, Routes } from '@angular/router';
import { ReportDescription } from '@marketplace/core/reporting/util';
import { areas } from '../../app/registry/areas';
import { FOR_SELLERS, MARKET_NUMBERS } from './report-access';
import { SPLITS } from './report-parts';

/** The pages and the server are written apart, so they have to agree. */
describe('the reports of all areas', () => {
  it('ask only for numbers their part of the business gets', async () => {
    const refused = (await findReports()).flatMap(({ page, metrics }) => {
      const [area, domain] = page.split('/');
      if (FOR_SELLERS.includes(area)) return [];
      const theirs = MARKET_NUMBERS[`${area}/${domain}`] ?? [];
      return metrics
        .filter((metric) => !theirs.includes(metric))
        .map((metric) => `${page}: ${metric}`);
    });

    expect(refused).toEqual([]);
  });

  it('split numbers by something the server knows', async () => {
    const unknown = (await findReports()).flatMap(({ page, splits = [] }) =>
      splits
        .filter(({ name }) => !SPLITS.has(name))
        .map(({ name }) => `${page}: ${name}`),
    );

    expect(unknown).toEqual([]);
  });

  it('have a layout of their own each', async () => {
    const reports = await findReports();

    expect(reports.length).toBeGreaterThan(10);
    expect(new Set(reports.map(({ page }) => page)).size).toBe(reports.length);
  });

  async function findReports(): Promise<readonly ReportDescription[]> {
    const domains = await Promise.all(
      areas
        .filter(({ path }) => ['insights', 'analytics'].includes(path))
        .map(({ load }) => load()),
    );
    const routes = await Promise.all(
      domains
        .flat()
        .map(async ({ loadChildren }) => (await loadChildren?.()) as Routes),
    );
    return routes.flat().flatMap(withChildren).flatMap(reportOf);
  }

  const withChildren = (route: Route): Route[] => [
    route,
    ...(route.children ?? []).flatMap(withChildren),
  ];
  const reportOf = ({ data }: Route): ReportDescription[] =>
    data?.['report'] ? [data['report']] : [];
});
