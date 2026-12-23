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
  RouteLoader,
  RouteRepository,
} from '@marketplace/entities/route/data-access';
import { Route, RouteDraft } from '@marketplace/entities/route/model';
import {
  RouteCard,
  RouteHighlight,
  RouteInspector,
  RouteLabel,
  RouteTile,
  RouteTitlePipe,
} from '@marketplace/entities/route/ui';

/** One record: round, the way it looks across the market. */
@Component({
  selector: 'records-route-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RouteCard,
    RouteHighlight,
    RouteInspector,
    RouteLabel,
    RouteTile,
    RouteTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './route-record-page.html',
  styleUrl: './route-record-page.scss',
})
export class RouteRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RouteRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.logistics.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RouteLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Round',
      description: 'One record: round.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Route>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RouteDraft>),
    );
    this.record.reload();
  }
}
