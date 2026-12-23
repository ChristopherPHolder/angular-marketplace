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
  RepairLoader,
  RepairRepository,
} from '@marketplace/entities/repair/data-access';
import { Repair, RepairDraft } from '@marketplace/entities/repair/model';
import {
  RepairCard,
  RepairHighlight,
  RepairInspector,
  RepairLabel,
  RepairTitlePipe,
} from '@marketplace/entities/repair/ui';

/** One record: repair, the way it looks across the market. */
@Component({
  selector: 'records-repair-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RepairCard,
    RepairHighlight,
    RepairInspector,
    RepairLabel,
    RepairTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './repair-record-page.html',
  styleUrl: './repair-record-page.scss',
})
export class RepairRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RepairRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RepairLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Repair',
      description: 'One record: repair.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Repair>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RepairDraft>),
    );
    this.record.reload();
  }
}
