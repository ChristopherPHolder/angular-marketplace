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
  IncidentLoader,
  IncidentRepository,
} from '@marketplace/entities/incident/data-access';
import { Incident, IncidentDraft } from '@marketplace/entities/incident/model';
import {
  IncidentCard,
  IncidentHighlight,
  IncidentInspector,
  IncidentLabel,
  IncidentTile,
  IncidentTitlePipe,
} from '@marketplace/entities/incident/ui';

/** One record: incident, the way it looks across the market. */
@Component({
  selector: 'records-incident-record-page',
  imports: [
    Alert,
    ErrorMessage,
    IncidentCard,
    IncidentHighlight,
    IncidentInspector,
    IncidentLabel,
    IncidentTile,
    IncidentTitlePipe,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './incident-record-page.html',
  styleUrl: './incident-record-page.scss',
})
export class IncidentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(IncidentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.governance.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(IncidentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Incident',
      description: 'One record: incident.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Incident>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<IncidentDraft>),
    );
    this.record.reload();
  }
}
