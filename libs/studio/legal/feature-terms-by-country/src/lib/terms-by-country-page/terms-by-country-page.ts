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
import { LegalStore } from '@marketplace/studio/legal/data-access';
import {
  TermsByCountryRow,
  readTermsByCountryRows,
} from '../read-terms-by-country';
import { TermsByCountryPageTable } from '../terms-by-country-page-table/terms-by-country-page-table';

/** Which terms count where. */
@Component({
  selector: 'studio-terms-by-country-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    ListToolbar,
    LoadingState,
    PageHeading,
    PageLayout,
    Slot,
    TermsByCountryPageTable,
    TextPipe,
  ],
  templateUrl: './terms-by-country-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class TermsByCountryPage {
  private readonly store = inject(LegalStore);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('studio.legal.manage'),
  );

  protected readonly kept = this.store.settings('terms-by-country');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readTermsByCountryRows(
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
  protected readonly lastRemoved = signal<TermsByCountryRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Terms by country',
      description: 'Which terms count where.',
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

  private async keep(rows: readonly TermsByCountryRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('terms-by-country', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
