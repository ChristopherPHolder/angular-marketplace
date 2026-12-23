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
  AbsenceLoader,
  AbsenceRepository,
} from '@marketplace/entities/absence/data-access';
import { Absence, AbsenceDraft } from '@marketplace/entities/absence/model';
import {
  AbsenceCard,
  AbsenceHighlight,
  AbsenceInspector,
  AbsenceLabel,
  AbsenceTitlePipe,
} from '@marketplace/entities/absence/ui';

/** One record: absence, the way it looks across the market. */
@Component({
  selector: 'records-absence-record-page',
  imports: [
    AbsenceCard,
    AbsenceHighlight,
    AbsenceInspector,
    AbsenceLabel,
    AbsenceTitlePipe,
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './absence-record-page.html',
  styleUrl: './absence-record-page.scss',
})
export class AbsenceRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(AbsenceRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.work.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(AbsenceLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Absence',
      description: 'One record: absence.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Absence>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<AbsenceDraft>),
    );
    this.record.reload();
  }
}
