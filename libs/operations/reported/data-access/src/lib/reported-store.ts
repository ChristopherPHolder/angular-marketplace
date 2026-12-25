import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { RecordHistories } from '@marketplace/core/activity/util';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Session } from '@marketplace/core/session/util';
import {
  AbuseReportLoader,
  AbuseReportRepository,
} from '@marketplace/entities/abuse-report/data-access';
import {
  ABUSE_REPORT_KIND,
  AbuseReport,
  AbuseReportDraft,
} from '@marketplace/entities/abuse-report/model';
import { ListingRepository } from '@marketplace/entities/listing/data-access';
import { Listing } from '@marketplace/entities/listing/model';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';
import {
  MEASURE_DONE,
  Measure,
  ReportCase,
  ReporterRecord,
  reporterRecords,
  toReportCases,
} from '@marketplace/operations/reported/util';

/** What a case is about, if it is still there. */
export interface ReportedThing {
  readonly listing?: Listing;
  readonly person?: User;
}

/** The most the server gives at once. The rest follows when these are done. */
const AT_ONCE = 100;
const OPEN = 'open,investigating';

/** What people report, and what is done about it. */
@Service()
export class ReportedStore {
  private readonly loader = inject(AbuseReportLoader);
  private readonly reports = inject(AbuseReportRepository);
  private readonly listings = inject(ListingRepository);
  private readonly people = inject(UserRepository);
  private readonly histories = inject(RecordHistories);
  private readonly permissions = inject(Permissions);
  private readonly session = inject(Session);
  private readonly version = signal(0);

  /** Those that wait, or those that are over. */
  list(isOver: () => boolean): ResourceRef<Page<AbuseReport> | undefined> {
    return reloadOn(
      this.loader.list(() => ({
        filters: {
          status: isOver() ? 'action-taken,dismissed' : OPEN,
        },
        pageSize: AT_ONCE,
      })),
      this.version,
    );
  }

  /** Everything about the same thing as this report. */
  case(id: () => string | undefined): ResourceRef<ReportCase | undefined> {
    return reloadOn(
      resource({
        params: id,
        loader: async ({ params }) => {
          const report = await this.reports.get(params);
          const about = sameThing(report);
          const { items } = about
            ? await this.reports.list(about)
            : { items: [report] };
          return toReportCases(items)[0];
        },
      }),
      this.version,
    );
  }

  thing(
    about: () => ReportCase | undefined,
  ): ResourceRef<ReportedThing | undefined> {
    return resource({
      params: () => {
        const { listingId, reportedUserId } = about()?.first ?? {};
        return about() && { listingId, reportedUserId };
      },
      loader: async ({ params: { listingId, reportedUserId } }) => {
        const [listing] = listingId
          ? await this.listings.find([listingId])
          : [];
        const [person] = reportedUserId
          ? await this.people.find([reportedUserId])
          : [];
        return { listing, person };
      },
    });
  }

  /** How often these people were right before. */
  records(
    about: () => ReportCase | undefined,
  ): ResourceRef<((personId: string) => ReporterRecord) | undefined> {
    return resource({
      params: () => about()?.reports.map(({ reportedById }) => reportedById),
      loader: async ({ params }) => {
        const { items } = await this.reports.list({
          filters: {
            reportedById: [...new Set(params)].join(),
            status: 'action-taken,dismissed',
          },
          pageSize: AT_ONCE,
        });
        return reporterRecords(items);
      },
    });
  }

  /** What somebody may change besides the reports. */
  readonly may = () => ({
    listings: this.permissions.can('operations.moderation.manage'),
    people: this.permissions.can('operations.people.manage'),
  });

  /** From now on it is up to whoever is signed in. */
  take(one: ReportCase): Promise<void> {
    const handledById = this.session.user()?.id;
    return this.changeOpen(one, () => ({
      status: 'investigating',
      handledById,
    }));
  }

  /** The people who reported it read what was done, and whoever it is about why. */
  async decide(
    one: ReportCase,
    measure: Measure,
    words?: string,
  ): Promise<void> {
    const { listingId, reportedUserId } = one.first;
    if (measure === 'take-down' && listingId) {
      await this.listings.change(listingId, { status: 'rejected' });
    }
    if (measure === 'block' && reportedUserId) {
      await this.people.change(reportedUserId, { status: 'blocked' });
    }
    if (words) await this.tell(one, words);
    await this.close(one, measure);
  }

  /** Without a look at each: nothing is changed besides the reports. */
  async dismiss(cases: readonly ReportCase[]): Promise<void> {
    await Promise.all(
      cases.map((one) => this.close(one, 'nothing', { isQuiet: true })),
    );
    this.refresh();
  }

  refresh(): void {
    this.version.update((version) => version + 1);
  }

  private async tell(
    { first: { listingId, reportedUserId } }: ReportCase,
    words: string,
  ): Promise<void> {
    const record = listingId
      ? { entities: 'listings', id: listingId }
      : reportedUserId && { entities: 'users', id: reportedUserId };
    if (record) await this.histories.say(record, words);
  }

  private async close(
    one: ReportCase,
    measure: Measure,
    { isQuiet = false } = {},
  ): Promise<void> {
    const status = measure === 'nothing' ? 'dismissed' : 'action-taken';
    const handledById = this.session.user()?.id;
    // Something has to be looked at before somebody acts on it.
    if (status === 'action-taken') {
      await this.changeEach(one, ({ status }) =>
        status === 'open' ? { status: 'investigating' } : undefined,
      );
    }
    await this.changeEach(one, () => ({
      status,
      handledById,
      decision: MEASURE_DONE[measure],
    }));
    if (!isQuiet) this.refresh();
  }

  private async changeOpen(
    one: ReportCase,
    changesOf: (report: AbuseReport) => Partial<AbuseReportDraft> | undefined,
  ): Promise<void> {
    await this.changeEach(one, changesOf);
    this.refresh();
  }

  private async changeEach(
    { reports }: ReportCase,
    changesOf: (report: AbuseReport) => Partial<AbuseReportDraft> | undefined,
  ): Promise<void> {
    await Promise.all(
      reports.filter(ABUSE_REPORT_KIND.isOpen).map((report) => {
        const changes = changesOf(report);
        return changes && this.reports.change(report.id, changes);
      }),
    );
  }
}

/** How to find the others. One about a message or a review stands for itself. */
function sameThing({
  subject,
  listingId,
  reportedUserId,
}: AbuseReport): ListRequest | undefined {
  if (subject === 'listing' && listingId) {
    return { filters: { subject, listingId }, pageSize: AT_ONCE };
  }
  if (subject === 'person' && reportedUserId) {
    return { filters: { subject, reportedUserId }, pageSize: AT_ONCE };
  }
  return undefined;
}
