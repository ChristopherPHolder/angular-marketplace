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
  FormAnswerLoader,
  FormAnswerRepository,
} from '@marketplace/entities/form-answer/data-access';
import {
  FORM_ANSWER_STATUSES,
  FormAnswerDraft,
} from '@marketplace/entities/form-answer/model';
import {
  FormAnswerWays,
  FormAnswerRow,
} from '@marketplace/entities/form-answer/ui';

/** Every record of this kind: answers. */
@Component({
  selector: 'records-form-answers-page',
  imports: [
    Alert,
    ErrorMessage,
    FormAnswerRow,
    FormAnswerWays,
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
  templateUrl: './form-answers-page.html',
  styleUrl: './form-answers-page.scss',
})
export class FormAnswersPage {
  private readonly repository = inject(FormAnswerRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That didn’t work for all of them. Try again in a moment.',
  );
  protected readonly address = injectListAddress({
    sort: '-sentAt',
    filters: ['status'],
  });
  protected readonly list = inject(FormAnswerLoader).list(this.address.request);
  protected readonly orders = [{ value: '-sentAt', label: 'Usual order' }];
  protected readonly fields = [
    {
      name: 'status',
      label: 'Status',
      options: FORM_ANSWER_STATUSES,
      isMain: true,
    },
  ];

  constructor() {
    describePage(() => ({
      title: 'Answers',
      description: 'Every record of this kind: answers.',
      isPrivate: true,
    }));
  }

  protected async move(ids: readonly string[], status: string): Promise<void> {
    await this.work.run(() =>
      Promise.all(
        ids.map((id) =>
          this.repository.change(id, { status } as Partial<FormAnswerDraft>),
        ),
      ),
    );
    this.list.reload();
  }
}
