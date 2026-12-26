import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  BusinessRule,
  BusinessRuleDraft,
} from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleLoader,
  BusinessRuleRepository,
} from '@marketplace/entities/business-rule/data-access';
import { NotificationLoader } from '@marketplace/entities/notification/data-access';

/** When the market writes to somebody, and when it holds back. */
@Service()
export class NotificationsLogicStore extends KindStore<
  BusinessRule,
  BusinessRuleDraft
> {
  protected readonly domain = 'rules-engine/notifications-logic';
  protected readonly loader = inject(BusinessRuleLoader);
  protected readonly repository = inject(BusinessRuleRepository);
  readonly notifications = moreOf(NotificationLoader);
  readonly notification = oneOf(NotificationLoader);
}
