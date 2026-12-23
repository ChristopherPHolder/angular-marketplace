import { TestBed } from '@angular/core/testing';
import { RecordHistoriesFake } from '@marketplace/core/activity/testing';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
} from '@marketplace/entities/abuse-report/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { provideReportedFakes } from '@marketplace/operations/reported/testing';
import {
  ReportCase,
  toReportCases,
} from '@marketplace/operations/reported/util';
import { ReportedStore } from './reported-store';

const LISTING = listingMother.build({ id: 'demo:1', status: 'live' });
const PERSON = userMother.build({ id: 'demo:9', status: 'active' });

describe(ReportedStore, () => {
  it('finds everything about the same listing, also what is over', async () => {
    const { store } = createStore([
      about(LISTING.id, { id: 'demo:1' }),
      about(LISTING.id, { id: 'demo:2', status: 'dismissed' }),
      about('demo:77', { id: 'demo:3' }),
    ]);

    const one = TestBed.runInInjectionContext(() => store.case(() => 'demo:1'));

    await expect
      .poll(() =>
        one
          .value()
          ?.reports.map(({ id }) => id)
          .toSorted(),
      )
      .toEqual(['demo:1', 'demo:2']);
  });

  it('takes a listing down, tells its seller, and closes every report', async () => {
    const { store, reports, listings, histories } = createStore([
      about(LISTING.id, { id: 'demo:1', status: 'open' }),
      about(LISTING.id, { id: 'demo:2', status: 'investigating' }),
    ]);

    await store.decide(theCase(reports), 'take-down', 'It may not be sold.');

    expect(listings.getListings()).toMatchObject([{ status: 'rejected' }]);
    await expect(
      histories.of({ entities: 'listings', id: LISTING.id }),
    ).resolves.toMatchObject([{ kind: 'said', text: 'It may not be sold.' }]);
    expect(reports.getAbuseReports()).toMatchObject([
      { status: 'action-taken', handledById: 'demo:3' },
      { status: 'action-taken', handledById: 'demo:3' },
    ]);
  });

  it('blocks an account', async () => {
    const { store, reports, people } = createStore([
      abuseReportMother.build({
        subject: 'person',
        listingId: undefined,
        reportedUserId: PERSON.id,
        status: 'open',
      }),
    ]);

    await store.decide(theCase(reports), 'block');

    expect(people.getUsers()).toMatchObject([{ status: 'blocked' }]);
  });

  it('leaves everything else alone when nothing is wrong', async () => {
    const { store, reports, listings } = createStore([
      about(LISTING.id, { status: 'open' }),
    ]);

    await store.dismiss([theCase(reports)]);

    expect(reports.getAbuseReports()).toMatchObject([{ status: 'dismissed' }]);
    expect(listings.getListings()).toEqual([LISTING]);
  });

  it('gives a case to whoever takes it', async () => {
    const { store, reports } = createStore([
      about(LISTING.id, { status: 'open', handledById: undefined }),
    ]);

    await store.take(theCase(reports));

    expect(reports.getAbuseReports()).toMatchObject([
      { status: 'investigating', handledById: 'demo:3' },
    ]);
  });

  function createStore(all: readonly AbuseReport[]) {
    TestBed.configureTestingModule({
      providers: [
        provideReportedFakes({
          reports: all,
          listings: [LISTING],
          people: [PERSON],
        }),
      ],
    });
    return {
      store: TestBed.inject(ReportedStore),
      reports: TestBed.inject(AbuseReportRepositoryFake),
      listings: TestBed.inject(ListingRepositoryFake),
      people: TestBed.inject(UserRepositoryFake),
      histories: TestBed.inject(RecordHistoriesFake),
    };
  }

  const theCase = (reports: AbuseReportRepositoryFake): ReportCase =>
    toReportCases(reports.getAbuseReports())[0];
});

const about = (listingId: string, changes: Partial<AbuseReport>) =>
  abuseReportMother.build({ subject: 'listing', listingId, ...changes });
