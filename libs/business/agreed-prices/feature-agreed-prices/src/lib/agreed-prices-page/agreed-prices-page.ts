import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { AgreedPricesStore } from '@marketplace/business/agreed-prices/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListToolbar } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AgreedPricesPageTable } from '../agreed-prices-page-table/agreed-prices-page-table';
import { AgreedPricesRow, readAgreedPricesRows } from '../read-agreed-prices';

/** What your company pays, next to what others pay. */
@Component({
  selector: 'business-agreed-prices-page',
  imports: [
    AgreedPricesPageTable,
    Alert,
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
  templateUrl: './agreed-prices-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class AgreedPricesPage {
  private readonly store = inject(AgreedPricesStore);

  protected readonly kept = this.store.settings('agreed-prices');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readAgreedPricesRows(this.kept.hasValue() ? this.kept.value() : undefined),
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
  protected readonly lastRemoved = signal<AgreedPricesRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Agreed prices',
      description: 'What your company pays, next to what others pay.',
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

  private async keep(rows: readonly AgreedPricesRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('agreed-prices', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
