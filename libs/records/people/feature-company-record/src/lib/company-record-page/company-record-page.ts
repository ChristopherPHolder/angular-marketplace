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
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyCard,
  CompanyHighlight,
  CompanyInspector,
  CompanyLabel,
  CompanyTile,
  CompanyTitlePipe,
} from '@marketplace/entities/company/ui';

/** One record: company, the way it looks across the market. */
@Component({
  selector: 'records-company-record-page',
  imports: [
    Alert,
    CompanyCard,
    CompanyHighlight,
    CompanyInspector,
    CompanyLabel,
    CompanyTile,
    CompanyTitlePipe,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './company-record-page.html',
  styleUrl: './company-record-page.scss',
})
export class CompanyRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(CompanyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(CompanyLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Company',
      description: 'One record: company.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Company>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<CompanyDraft>),
    );
    this.record.reload();
  }
}
