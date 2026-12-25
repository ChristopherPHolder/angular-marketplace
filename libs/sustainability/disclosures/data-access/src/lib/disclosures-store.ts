import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { DocumentLoader } from '@marketplace/entities/document/data-access';

/** The yearly account to authorities and the public. */
@Service()
export class DisclosuresStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'sustainability/disclosures';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly documents = moreOf(DocumentLoader);
  readonly document = oneOf(DocumentLoader);
}
