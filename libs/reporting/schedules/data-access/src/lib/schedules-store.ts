import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Report, ReportDraft } from '@marketplace/entities/report/model';
import {
  ReportLoader,
  ReportRepository,
} from '@marketplace/entities/report/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** Reports that arrive by themselves. */
@Service()
export class SchedulesStore extends KindStore<Report, ReportDraft> {
  protected readonly domain = 'reporting/schedules';
  protected readonly loader = inject(ReportLoader);
  protected readonly repository = inject(ReportRepository);
  protected override readonly moves = ['published', 'archived'] as const;
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
