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
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserCard,
  UserHighlight,
  UserInspector,
  UserLabel,
  UserTile,
  UserTitlePipe,
} from '@marketplace/entities/user/ui';

/** One record: person, the way it looks across the market. */
@Component({
  selector: 'records-user-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
    UserCard,
    UserHighlight,
    UserInspector,
    UserLabel,
    UserTile,
    UserTitlePipe,
  ],
  templateUrl: './user-record-page.html',
  styleUrl: './user-record-page.scss',
})
export class UserRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(UserRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.people.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(UserLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Person',
      description: 'One record: person.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<User>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<UserDraft>),
    );
    this.record.reload();
  }
}
