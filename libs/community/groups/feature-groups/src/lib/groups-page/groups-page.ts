import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { GroupsStore } from '@marketplace/community/groups/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { GroupsPageTable } from '../groups-page-table/groups-page-table';
import { readGroupsRows } from '../read-groups';

/** Find the people who care about the same things. */
@Component({
  selector: 'community-groups-page',
  imports: [
    Alert,
    ErrorMessage,
    GroupsPageTable,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './groups-page.html',
})
export class GroupsPage {
  private readonly store = inject(GroupsStore);

  protected readonly kept = this.store.settings('groups');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readGroupsRows(this.kept.hasValue() ? this.kept.value() : undefined),
  );
  protected readonly words = signal('');
  protected readonly shown = computed(() => {
    const words = this.words().trim().toLowerCase();
    return this.rows().filter((row) =>
      Object.values(row).join(' ').toLowerCase().includes(words),
    );
  });
  protected readonly keeping = new Attempt(
    'We couldn’t keep that. Try it again.',
  );

  constructor() {
    describePage(() => ({
      title: 'Groups',
      description: 'Find the people who care about the same things.',
    }));
  }
}
