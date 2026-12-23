import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ApiRequest,
  apiRequestTitle,
} from '@marketplace/entities/api-request/model';
import {
  ApiRequestCard,
  ApiRequestHighlight,
  ApiRequestInspector,
  ApiRequestTitlePipe,
} from '@marketplace/entities/api-request/ui';
import { ApiUsageStore } from '@marketplace/integrations/api-usage/data-access';
import { ConsumerUsagePageFacts } from '../consumer-usage-page-facts/consumer-usage-page-facts';

/** One call, its answer and how long it took. */
@Component({
  selector: 'integrations-consumer-usage-page',
  imports: [
    ActionsMenu,
    Alert,
    ApiRequestCard,
    ApiRequestHighlight,
    ApiRequestInspector,
    ApiRequestTitlePipe,
    Arrangement,
    ConsumerUsagePageFacts,
    Each,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './consumer-usage-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ConsumerUsagePage {
  private readonly store = inject(ApiUsageStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('integrations.api-usage.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly apiRequest = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const apiRequest = this.apiRequest.hasValue()
        ? this.apiRequest.value()
        : undefined;
      return {
        title: apiRequest ? apiRequestTitle(apiRequest) : 'Consumer usage',
        description: 'One call, its answer and how long it took.',
        isPrivate: true,
      };
    });
  }

  protected async save(changes: Partial<ApiRequest>): Promise<void> {
    const apiRequest = this.apiRequest.value();
    if (!apiRequest) return;
    await this.saving.run(async () =>
      this.apiRequest.set(await this.store.change(apiRequest.id, changes)),
    );
  }
}
