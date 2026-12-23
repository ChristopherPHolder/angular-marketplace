import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AbuseReportLoader } from '@marketplace/entities/abuse-report/data-access';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { UserLoader } from '@marketplace/entities/user/data-access';
import { User } from '@marketplace/entities/user/model';

/** Finds what the abuse screening of a page show. */
@Service()
export class AbuseScreeningStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly usersLoader = inject(UserLoader);

  abuseReports(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<AbuseReport> | undefined> {
    return this.abuseReportsLoader.list(request);
  }

  abuseReport(
    id: () => string | undefined,
  ): ResourceRef<AbuseReport | undefined> {
    return this.abuseReportsLoader.one(id);
  }

  users(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<User> | undefined> {
    return this.usersLoader.list(request);
  }

  user(id: () => string | undefined): ResourceRef<User | undefined> {
    return this.usersLoader.one(id);
  }
}
