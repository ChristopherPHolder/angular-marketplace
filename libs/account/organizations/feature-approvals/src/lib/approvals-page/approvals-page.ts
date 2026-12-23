import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { OrganizationsStore } from '@marketplace/account/organizations/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ApprovalsPageTable } from '../approvals-page-table/approvals-page-table';
import { ApprovalsRow, readApprovalsRows } from '../read-approvals';

/** Orders of your people that wait for a yes. */
@Component({
  selector: 'account-approvals-page',
  imports: [
    Alert,
    ApprovalsPageTable,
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
  templateUrl: './approvals-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class ApprovalsPage {
  private readonly store = inject(OrganizationsStore);

  protected readonly kept = this.store.settings('approvals');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readApprovalsRows(this.kept.hasValue() ? this.kept.value() : undefined),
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
  protected readonly lastRemoved = signal<ApprovalsRow | undefined>(undefined);

  constructor() {
    describePage(() => ({
      title: 'Approvals',
      description: 'Orders of your people that wait for a yes.',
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
        row.id === id ? { ...row, approved: !row.approved } : row,
      ),
    );
  }

  private async keep(rows: readonly ApprovalsRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('approvals', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
