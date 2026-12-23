import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import { provideReportedFakes } from '@marketplace/operations/reported/testing';
import { ReportsPage } from './reports-page';

const ALL = [
  about('Comet 3', { id: 'demo:1', reportedById: 'demo:20' }),
  about('Comet 3', { id: 'demo:2', reportedById: 'demo:21' }),
  about('Lantern', { id: 'demo:3', handledById: 'demo:3', reason: 'spam' }),
  about('Teapot', { id: 'demo:4', status: 'dismissed' }),
];

describe(ReportsPage, () => {
  it('has one line for each thing that waits', async () => {
    await mountPage();

    expect(names()).toEqual(['Comet 3', 'Lantern']);
    expect(screen.getByRole('row', { name: /Comet 3/ }).textContent).toContain(
      '× 2',
    );
  });

  it('shows what is mine, and what is over', async () => {
    await mountPage();

    await userEvent.click(screen.getByRole('radio', { name: 'Mine' }));
    await expect.poll(names).toEqual(['Lantern']);

    await userEvent.click(screen.getByRole('radio', { name: 'Done' }));
    await expect.poll(names).toEqual(['Teapot']);
  });

  it('closes several at once', async () => {
    const reports = await mountPage();

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Select Comet 3' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Nothing wrong with them' }),
    );

    await expect.poll(names).toEqual(['Lantern']);
    expect(
      reports
        .getAbuseReports()
        .filter(({ listingName }) => listingName === 'Comet 3')
        .map(({ status }) => status),
    ).toEqual(['dismissed', 'dismissed']);
  });

  it('lets people who only look choose nothing', async () => {
    await mountPage(['operations.reported.view']);

    expect(screen.queryByRole('checkbox')).toBeNull();
  });

  async function mountPage(permissions?: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [
        provideReportedFakes({ reports: ALL, listings: [], permissions }),
        provideRouter([{ path: '', component: ReportsPage }]),
      ],
    });
    await RouterTestingHarness.create('/');
    await screen.findByRole('table', { name: 'Reports' });
    return TestBed.inject(AbuseReportRepositoryFake);
  }

  const names = () =>
    within(screen.getByRole('table'))
      .getAllByRole('link')
      .map((one) => one.textContent);
});

function about(name: string, changes: Partial<AbuseReport>): AbuseReport {
  return abuseReportMother.build({
    subject: 'listing',
    listingId: `demo:${name}`,
    listingName: name,
    reason: 'fraud',
    status: 'open',
    priority: 'normal',
    handledById: undefined,
    handledByName: undefined,
    ...changes,
  });
}
