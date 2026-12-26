import { Component, computed, linkedSignal, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { describeOpenPage, injectOpenPage } from '../open-page';
import { OwnListPage as OwnListDescription } from '../pages';
import { OwnRow, readOwnRows } from './own-rows';
import { OwnTable } from './own-table';

/** A list a person or a team keeps themselves. It lives in the settings of the page. */
@Component({
  selector: 'core-own-list-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    OwnTable,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './own-list-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class OwnListPage {
  protected readonly open = injectOpenPage<OwnListDescription>();
  protected readonly columns = this.open.page.columns;
  protected readonly first = this.columns[0].name;
  /** Visitors only read it. */
  protected readonly canEdit = computed(
    () => this.open.isPrivate && this.open.canManage(),
  );

  protected readonly kept = this.open.store.settings(this.open.page.name);
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readOwnRows(
      this.kept.hasValue() ? this.kept.value() : undefined,
      this.columns,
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
  protected readonly lastRemoved = signal<OwnRow | undefined>(undefined);

  constructor() {
    describeOpenPage(this.open);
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

  protected flip(id: string, column: string): Promise<boolean> {
    return this.keep(
      this.rows().map((row) =>
        row.id === id ? { ...row, [column]: !row[column] } : row,
      ),
    );
  }

  private async keep(rows: readonly OwnRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.open.store.keep(this.open.page.name, { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
