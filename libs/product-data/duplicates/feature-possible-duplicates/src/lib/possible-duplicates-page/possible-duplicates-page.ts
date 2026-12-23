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
import { DuplicatesStore } from '@marketplace/product-data/duplicates/data-access';
import { PossibleDuplicatesPageTable } from '../possible-duplicates-page-table/possible-duplicates-page-table';
import {
  PossibleDuplicatesRow,
  readPossibleDuplicatesRows,
} from '../read-possible-duplicates';

/** Pairs that may be one item. */
@Component({
  selector: 'product-data-possible-duplicates-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    PossibleDuplicatesPageTable,
    Slot,
    TextPipe,
  ],
  templateUrl: './possible-duplicates-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class PossibleDuplicatesPage {
  private readonly store = inject(DuplicatesStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('product-data.duplicates.manage'),
  );

  protected readonly kept = this.store.settings('possible-duplicates');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readPossibleDuplicatesRows(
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
  protected readonly lastRemoved = signal<PossibleDuplicatesRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Possible duplicates',
      description: 'Pairs that may be one item.',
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
        row.id === id ? { ...row, sameBarcode: !row.sameBarcode } : row,
      ),
    );
  }

  private async keep(rows: readonly PossibleDuplicatesRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('possible-duplicates', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
