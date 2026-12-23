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
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ApiKey,
  ApiKeyStatus,
  apiKeyTitle,
} from '@marketplace/entities/api-key/model';
import {
  ApiKeyCard,
  ApiKeyHighlight,
  ApiKeyInspector,
  ApiKeyLabel,
  ApiKeyTitlePipe,
} from '@marketplace/entities/api-key/ui';
import { ServiceAccountsStore } from '@marketplace/identity/service-accounts/data-access';
import { ServiceAccountPageFacts } from '../service-account-page-facts/service-account-page-facts';

/** Owner, scopes and last use of one key. */
@Component({
  selector: 'identity-service-account-page',
  imports: [
    ActionsMenu,
    Alert,
    ApiKeyCard,
    ApiKeyHighlight,
    ApiKeyInspector,
    ApiKeyLabel,
    ApiKeyTitlePipe,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    ServiceAccountPageFacts,
    Slot,
    TextPipe,
  ],
  templateUrl: './service-account-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ServiceAccountPage {
  private readonly store = inject(ServiceAccountsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('identity.service-accounts.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly apiKey = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const apiKey = this.apiKey.hasValue() ? this.apiKey.value() : undefined;
    return [
      { label: 'Made', at: apiKey?.createdAt },
      { label: 'Valid until', at: apiKey?.expiresAt },
      { label: 'Last used', at: apiKey?.lastUsedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.apiKey.hasValue() &&
    this.permissions.can('identity.service-accounts.manage')
      ? this.store.steps(this.apiKey.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const apiKey = this.apiKey.hasValue() ? this.apiKey.value() : undefined;
      return {
        title: apiKey ? apiKeyTitle(apiKey) : 'Service account',
        description: 'Owner, scopes and last use of one key.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: ApiKeyStatus): Promise<void> {
    const apiKey = this.apiKey.value();
    if (!apiKey) return;
    await this.moving.run(async () =>
      this.apiKey.set(await this.store.move(apiKey, status)),
    );
  }
  protected async save(changes: Partial<ApiKey>): Promise<void> {
    const apiKey = this.apiKey.value();
    if (!apiKey) return;
    await this.saving.run(async () =>
      this.apiKey.set(await this.store.change(apiKey.id, changes)),
    );
  }
}
