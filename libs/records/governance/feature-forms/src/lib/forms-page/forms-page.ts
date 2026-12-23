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
  FormLoader,
  FormRepository,
} from '@marketplace/entities/form/data-access';
import { FORM_STATUSES, FormDraft } from '@marketplace/entities/form/model';
import { FormWays, FormRow } from '@marketplace/entities/form/ui';

/** Every record of this kind: forms. */
@Component({
  selector: 'records-forms-page',
  imports: [
    Alert,
    ErrorMessage,
    FormRow,
    FormWays,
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
  templateUrl: './forms-page.html',
  styleUrl: './forms-page.scss',
})
export class FormsPage {
  private readonly repository = inject(FormRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-updatedAt',
    filters: ['status'],
  });
  protected readonly list = inject(FormLoader).list(this.address.request);
  protected readonly orders = [{ value: '-updatedAt', label: 'Usual order' }];
  protected readonly fields = [
    { name: 'status', label: 'Status', options: FORM_STATUSES, isMain: true },
  ];

  constructor() {
    describePage(() => ({
      title: 'Forms',
      description: 'Every record of this kind: forms.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<FormDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
