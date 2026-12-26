import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { ApiRequestLoader } from '@marketplace/entities/api-request/data-access';
import { WebhookLoader } from '@marketplace/entities/webhook/data-access';

/** Where people who build on the market start. */
@Service()
export class HomeStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'developers/home';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  readonly apiRequests = moreOf(ApiRequestLoader);
  readonly apiRequest = oneOf(ApiRequestLoader);
  readonly webhooks = moreOf(WebhookLoader);
  readonly webhook = oneOf(WebhookLoader);
}
