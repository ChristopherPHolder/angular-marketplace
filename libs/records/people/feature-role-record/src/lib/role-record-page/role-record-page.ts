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
  RoleLoader,
  RoleRepository,
} from '@marketplace/entities/role/data-access';
import { Role, RoleDraft } from '@marketplace/entities/role/model';
import {
  RoleCard,
  RoleHighlight,
  RoleInspector,
  RoleLabel,
  RoleTile,
  RoleTitlePipe,
} from '@marketplace/entities/role/ui';

/** One record: role, the way it looks across the market. */
@Component({
  selector: 'records-role-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    RoleCard,
    RoleHighlight,
    RoleInspector,
    RoleLabel,
    RoleTile,
    RoleTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './role-record-page.html',
  styleUrl: './role-record-page.scss',
})
export class RoleRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(RoleRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(RoleLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Role',
      description: 'One record: role.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Role>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<RoleDraft>),
    );
    this.record.reload();
  }
}
