import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  DecisionLogSeed,
  provideDecisionLogFakes,
} from '@marketplace/rules-engine/decision-log/testing';
import { DecisionsPage } from '../decisions-page/decisions-page';

describe(DecisionsPage, () => {
  it('shows what there is', async () => {
    const reports = reportMother.list(3, {});
    await openPage({ reports });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Decisions' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(reportTitle(reports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      reports: [
        reportMother.build({ id: 'demo:1', title: 'Lantern' }),
        reportMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ reports: reportMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const reports = reportMother.list(1, {});
    await openPage({ reports }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ReportRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reportTitle(reports[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ reports: reportMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(ReportRepositoryFake).getReports().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = reportMother.list(2);
    await openPage(
      {
        reports: [
          { ...first, status: 'draft' },
          { ...second, status: 'published' },
        ],
      },
      '?status=published',
    );

    expect(
      (await screen.findAllByText(reportTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(reportTitle(first))).toEqual([]);
  });

  async function openPage(seed: DecisionLogSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDecisionLogFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DecisionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ReportRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
