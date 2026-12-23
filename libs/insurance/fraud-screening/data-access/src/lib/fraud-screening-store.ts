import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { AbuseReportLoader } from '@marketplace/entities/abuse-report/data-access';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';

/** Finds what the fraud screening of a page show. */
@Service()
export class FraudScreeningStore {
  private readonly abuseReportsLoader = inject(AbuseReportLoader);
  private readonly claimsLoader = inject(ClaimLoader);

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

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(request);
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }
}
