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
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { ExportsStore } from '@marketplace/insights/exports/data-access';
import { ExportsPageTable } from '../exports-page-table/exports-page-table';
import { ExportsPageToolbar } from '../exports-page-toolbar/exports-page-toolbar';
import { ExportsRow, readExportsRows } from '../read-exports';

/** Files you made. We keep them for thirty days. */
@Component({
  selector: 'insights-exports-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ExportsPageTable,
    ExportsPageToolbar,
    ListEmpty,
    PageHeading,
    PageLayout,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './exports-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class ExportsPage {
  private readonly store = inject(ExportsStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('insights.exports.manage'),
  );

  protected readonly kept = this.store.settings('exports');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readExportsRows(this.kept.hasValue() ? this.kept.value() : undefined),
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
  protected readonly lastRemoved = signal<ExportsRow | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Exports',
      description: 'Files you made. We keep them for thirty days.',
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

  private async keep(rows: readonly ExportsRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('exports', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
