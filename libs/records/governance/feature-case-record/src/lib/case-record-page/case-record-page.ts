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
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseCard,
  CaseHighlight,
  CaseInspector,
  CaseLabel,
  CaseTile,
  CaseTitlePipe,
} from '@marketplace/entities/case/ui';

/** One record: case, the way it looks across the market. */
@Component({
  selector: 'records-case-record-page',
  imports: [
    Alert,
    CaseCard,
    CaseHighlight,
    CaseInspector,
    CaseLabel,
    CaseTile,
    CaseTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './case-record-page.html',
  styleUrl: './case-record-page.scss',
})
export class CaseRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CaseRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CaseLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Case',
      description: 'One record: case.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Case>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CaseDraft>),
    );
    this.record.reload();
  }
}
