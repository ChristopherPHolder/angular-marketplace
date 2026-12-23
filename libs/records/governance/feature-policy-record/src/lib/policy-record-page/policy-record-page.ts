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
  PolicyLoader,
  PolicyRepository,
} from '@marketplace/entities/policy/data-access';
import { Policy, PolicyDraft } from '@marketplace/entities/policy/model';
import {
  PolicyCard,
  PolicyHighlight,
  PolicyInspector,
  PolicyLabel,
  PolicyTile,
  PolicyTitlePipe,
} from '@marketplace/entities/policy/ui';

/** One record: policy, the way it looks across the market. */
@Component({
  selector: 'records-policy-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PolicyCard,
    PolicyHighlight,
    PolicyInspector,
    PolicyLabel,
    PolicyTile,
    PolicyTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './policy-record-page.html',
  styleUrl: './policy-record-page.scss',
})
export class PolicyRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PolicyRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PolicyLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Policy',
      description: 'One record: policy.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Policy>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PolicyDraft>),
    );
    this.record.reload();
  }
}
