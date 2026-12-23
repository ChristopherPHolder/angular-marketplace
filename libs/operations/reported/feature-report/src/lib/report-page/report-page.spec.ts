import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  REPORTED_PERMISSIONS,
  provideReportedFakes,
} from '@marketplace/operations/reported/testing';
import { ReportPage } from './report-page';

const LISTING = listingMother.build({
  id: 'demo:1',
  title: 'Comet 3',
  status: 'live',
});
const said = (id: string, changes = {}) =>
  abuseReportMother.build({
    id,
    subject: 'listing',
    listingId: LISTING.id,
    listingName: LISTING.title,
    status: 'open',
    reason: 'prohibited',
    decision: undefined,
    handledById: undefined,
    handledByName: undefined,
    ...changes,
  });

describe(ReportPage, () => {
  it('shows everything people said about it', async () => {
    await mountPage();

    const reports = (
      await screen.findByRole('heading', { name: 'What 2 reports say' })
    ).closest('section') as HTMLElement;

    expect(within(reports).getAllByRole('listitem')).toHaveLength(2);
  });

  it('takes it down, with the reason most people gave', async () => {
    const { listings, reports } = await mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take it down' }),
    );
    expect(
      screen.getByRole<HTMLInputElement>('radio', {
        name: 'It may not be sold here',
      }).checked,
    ).toBe(true);
    await userEvent.click(screen.getByRole('button', { name: 'Take it down' }));

    await expect
      .poll(() => reports.getAbuseReports().map(({ status }) => status))
      .toEqual(['action-taken', 'action-taken']);
    expect(listings.getListings()).toMatchObject([{ status: 'rejected' }]);
    await expect(
      screen.findAllByText(/It was taken down/),
    ).resolves.not.toHaveLength(0);
  });

  it('only closes reports for people who may not change listings', async () => {
    await mountPage(
      REPORTED_PERMISSIONS.filter((one) => one.startsWith('operations.rep')),
    );

    await expect(
      screen.findByRole('button', { name: 'Nothing wrong with it' }),
    ).resolves.toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: 'Take it down' })).toBeNull();
  });

  it('decides nothing for people who only look', async () => {
    await mountPage(['operations.reported.view']);

    await screen.findByText('Nobody looks after this yet.');
    expect(screen.queryByRole('button', { name: /Nothing wrong/ })).toBeNull();
  });

  async function mountPage(permissions = REPORTED_PERMISSIONS) {
    TestBed.configureTestingModule({
      providers: [
        provideReportedFakes({
          reports: [said('demo:1'), said('demo:2')],
          listings: [LISTING],
          permissions,
        }),
        provideRouter([{ path: ':id', component: ReportPage }]),
      ],
    });
    await RouterTestingHarness.create('/demo:1');
    return {
      reports: TestBed.inject(AbuseReportRepositoryFake),
      listings: TestBed.inject(ListingRepositoryFake),
    };
  }
});
