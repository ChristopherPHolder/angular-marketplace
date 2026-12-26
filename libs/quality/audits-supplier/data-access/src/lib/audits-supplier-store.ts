import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';

/** Visiting suppliers to see how they work. */
@Service()
export class AuditsSupplierStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'quality/audits-supplier';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly suppliers = moreOf(SupplierLoader);
  readonly supplier = oneOf(SupplierLoader);
}
