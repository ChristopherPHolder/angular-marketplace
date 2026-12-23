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
  InstalledAppLoader,
  InstalledAppRepository,
} from '@marketplace/entities/installed-app/data-access';
import {
  INSTALLED_APP_STATUSES,
  InstalledAppDraft,
} from '@marketplace/entities/installed-app/model';
import {
  InstalledAppWays,
  InstalledAppRow,
} from '@marketplace/entities/installed-app/ui';

/** Every record of this kind: installed apps. */
@Component({
  selector: 'records-installed-apps-page',
  imports: [
    Alert,
    ErrorMessage,
    InstalledAppRow,
    InstalledAppWays,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './installed-apps-page.html',
  styleUrl: './installed-apps-page.scss',
})
export class InstalledAppsPage {
  private readonly repository = inject(InstalledAppRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.technology.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: 'installedAt',
    filters: ['status'],
  });
  protected readonly list = inject(InstalledAppLoader).list(
    this.address.request,
  );
  protected readonly orders = [{ value: 'installedAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: INSTALLED_APP_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Installed apps',
      description: 'Every record of this kind: installed apps.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<InstalledAppDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
