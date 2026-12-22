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
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { PaymentsStore } from '@marketplace/purchase/payments/data-access';
import { PaymentMethodsPageTable } from '../payment-methods-page-table/payment-methods-page-table';
import { PaymentMethodsPageToolbar } from '../payment-methods-page-toolbar/payment-methods-page-toolbar';
import {
  PaymentMethodsRow,
  readPaymentMethodsRows,
} from '../read-payment-methods';

/** The cards and accounts you can pay with. */
@Component({
  selector: 'purchase-payment-methods-page',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    ListEmpty,
    PageHeading,
    PageLayout,
    PaymentMethodsPageTable,
    PaymentMethodsPageToolbar,
    Skeleton,
    SkeletonGroup,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-methods-page.html',
  styles: `
    .undo {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
  `,
})
export class PaymentMethodsPage {
  private readonly store = inject(PaymentsStore);

  protected readonly kept = this.store.settings('payment-methods');
  /** Changes show at once, and go back when the backend says no. */
  private readonly rows = linkedSignal(() =>
    readPaymentMethodsRows(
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
  protected readonly lastRemoved = signal<PaymentMethodsRow | undefined>(
    undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Payment methods',
      description: 'The cards and accounts you can pay with.',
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
        row.id === id ? { ...row, usedFirst: !row.usedFirst } : row,
      ),
    );
  }

  private async keep(rows: readonly PaymentMethodsRow[]): Promise<boolean> {
    const before = this.rows();
    this.rows.set(rows);
    const isKept = await this.keeping.run(() =>
      this.store.keep('payment-methods', { rows }),
    );
    if (!isKept) this.rows.set(before);
    return isKept;
  }
}
