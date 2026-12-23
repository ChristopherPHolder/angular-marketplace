import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  QuestionLoader,
  QuestionRepository,
} from '@marketplace/entities/question/data-access';
import { Question, QuestionDraft } from '@marketplace/entities/question/model';
import {
  QuestionCard,
  QuestionHighlight,
  QuestionInspector,
  QuestionLabel,
  QuestionTitlePipe,
} from '@marketplace/entities/question/ui';

/** One record: question, the way it looks across the market. */
@Component({
  selector: 'records-question-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    QuestionCard,
    QuestionHighlight,
    QuestionInspector,
    QuestionLabel,
    QuestionTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './question-record-page.html',
  styleUrl: './question-record-page.scss',
})
export class QuestionRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(QuestionRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.catalog.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(QuestionLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Question',
      description: 'One record: question.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Question>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<QuestionDraft>),
    );
    this.record.reload();
  }
}
