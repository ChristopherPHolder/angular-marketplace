import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { reportTitle } from '@marketplace/entities/report/model';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  ActivityTrailSeed,
  provideActivityTrailFakes,
} from '@marketplace/identity/activity-trail/testing';
import { ActivityOverviewPage } from '../activity-overview-page/activity-overview-page';

describe(ActivityOverviewPage, () => {
  it('shows the newest', async () => {
    openPage({ reports: [reportMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          reportTitle(reportMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ reports: reportMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ reports: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(reportTitle(reportMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Audit events/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/identity/activity-trail');
  });

  function openPage(seed: ActivityTrailSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideActivityTrailFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ReportRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ActivityOverviewPage);
    return fake;
  }
});
