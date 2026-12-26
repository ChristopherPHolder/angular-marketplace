import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Cover, CoverDraft } from '@marketplace/entities/cover/model';
import {
  CoverLoader,
  CoverRepository,
} from '@marketplace/entities/cover/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** Covers about to run out. */
@Service()
export class RenewalsDeskStore extends KindStore<Cover, CoverDraft> {
  protected readonly domain = 'insurance/renewals-desk';
  protected readonly loader = inject(CoverLoader);
  protected readonly repository = inject(CoverRepository);
  protected override readonly moves = ['active', 'cancelled'] as const;
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
