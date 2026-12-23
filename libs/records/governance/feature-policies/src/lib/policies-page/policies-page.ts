import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  ListEmpty,
  ListFilters,
  ListPages,
  ListToolbar,
} from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import {
  POLICY_STATUSES,
  PolicyDraft,
} from '@marketplace/entities/policy/model';
import { PolicyWays, PolicyRow } from '@marketplace/entities/policy/ui';

/** Every record of this kind: policies. */
@Component({
  selector: 'records-policies-page',
  imports: [
    Alert,
    ErrorMessage,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PolicyRow,
    PolicyWays,
    Slot,
    TextPipe,
  ],
  templateUrl: './policies-page.html',
  styleUrl: './policies-page.scss',
})
export class PoliciesPage {
  private readonly repository = inject(PolicyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'title',
    filters: ['status'],
  });
  protected readonly list = inject(PolicyLoader).list(this.address.request);
  protected readonly orders = [{ value: 'title', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: POLICY_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Policies',
      description: 'Every record of this kind: policies.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<PolicyDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
