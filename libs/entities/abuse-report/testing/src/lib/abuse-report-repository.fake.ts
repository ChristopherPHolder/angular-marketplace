import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { AbuseReportRepository } from '@marketplace/entities/abuse-report/data-access';
import {
  AbuseReport,
  AbuseReportDraft,
  ABUSE_REPORT_KIND,
} from '@marketplace/entities/abuse-report/model';
import { abuseReportMother } from './abuse-report.mother';

/** Keeps reports in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class AbuseReportRepositoryFake extends KindRepositoryFake<
  AbuseReport,
  AbuseReportDraft
> {
  readonly kind = ABUSE_REPORT_KIND;
  protected readonly mother = abuseReportMother;
}

export function provideAbuseReportRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    AbuseReportRepositoryFake,
    { provide: AbuseReportRepository, useExisting: AbuseReportRepositoryFake },
  ]);
}
