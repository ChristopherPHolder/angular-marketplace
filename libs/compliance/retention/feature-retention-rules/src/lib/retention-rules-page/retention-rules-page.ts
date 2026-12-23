import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { RetentionStore } from '@marketplace/compliance/retention/data-access';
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
import {
  RetentionRulesRow,
  readRetentionRulesRows,
} from '../read-retention-rules';
import { RetentionRulesPageTable } from '../retention-rules-page-table/retention-rules-page-table';

/** How long each kind of record stays. */
@Component({
  selector: 'compliance-retention-rules-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    RetentionRulesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './retention-rules-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class RetentionRulesPage {
  private readonly store = inject(RetentionStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('compliance.retention.manage'),
  );

  protected readonly kept = this.store.settings('retention-rules');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readRetentionRulesRows(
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
  protected readonly lastRemoved = signal<RetentionRulesRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Retention rules',
      description: 'How long each kind of record stays.',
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
        row.id === id ? { ...row, active: !row.active } : row,
      ),
    );
  }

  private async keep(rows: readonly RetentionRulesRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('retention-rules', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
