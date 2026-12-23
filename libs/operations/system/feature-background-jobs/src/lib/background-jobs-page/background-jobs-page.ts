import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SystemStore } from '@marketplace/operations/system/data-access';
import { BackgroundJobsPageTable } from '../background-jobs-page-table/background-jobs-page-table';
import {
  BackgroundJobsRow,
  readBackgroundJobsRows,
} from '../read-background-jobs';

/** What works while nobody looks. */
@Component({
  selector: 'operations-background-jobs-page',
  imports: [
    Alert,
    BackgroundJobsPageTable,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './background-jobs-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class BackgroundJobsPage {
  private readonly store = inject(SystemStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('operations.system.manage'),
  );

  protected readonly kept = this.store.settings('background-jobs');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readBackgroundJobsRows(
      this.kept.hasValue() ? this.kept.value() : undefined,
    ),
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
  protected readonly lastRemoved = signal<BackgroundJobsRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Background jobs',
      description: 'What works while nobody looks.',
      isPrivate: true,
    }));
  }

  protected async remove(id: string): Promise<void> {
    const row = this.rows().find((one) => one.id === id);
    if (await this.keep(this.rows().filter((one) => one !== row)))
      this.lastRemoved.set(row);
  }

  protected async bringBack(): Promise<void> {
    const row = this.lastRemoved();
    if (row && (await this.keep([...this.rows(), row])))
      this.lastRemoved.set(undefined);
  }

  protected flip(id: string): Promise<boolean> {
    return this.keep(
      this.rows().map((row) =>
        row.id === id ? { ...row, wentWell: !row.wentWell } : row,
      ),
    );
  }

  private async keep(rows: readonly BackgroundJobsRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('background-jobs', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
