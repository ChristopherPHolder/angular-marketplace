import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { ItemLoader } from '@marketplace/entities/item/data-access';

/** What we wrap goods in, and how much. */
@Service()
export class PackagingFootprintStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'sustainability/packaging-footprint';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly items = moreOf(ItemLoader);
  readonly item = oneOf(ItemLoader);
}
