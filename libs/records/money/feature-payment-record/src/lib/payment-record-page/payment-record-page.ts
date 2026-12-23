import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { Permissions } from '@marketplace/core/permissions/util';
import { Alert } from '@marketplace/design-system/alert';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PaymentLoader,
  PaymentRepository,
} from '@marketplace/entities/payment/data-access';
import { Payment, PaymentDraft } from '@marketplace/entities/payment/model';
import {
  PaymentCard,
  PaymentHighlight,
  PaymentInspector,
  PaymentLabel,
  PaymentTile,
  PaymentTitlePipe,
} from '@marketplace/entities/payment/ui';

/** One record: payment, the way it looks across the market. */
@Component({
  selector: 'records-payment-record-page',
  imports: [
    Alert,
    ErrorMessage,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PaymentCard,
    PaymentHighlight,
    PaymentInspector,
    PaymentLabel,
    PaymentTile,
    PaymentTitlePipe,
    Slot,
    TextPipe,
  ],
  templateUrl: './payment-record-page.html',
  styleUrl: './payment-record-page.scss',
})
export class PaymentRecordPage {
  private readonly params = toSignal(inject(ActivatedRoute).paramMap, {
    requireSync: true,
  });
  protected readonly id = computed(() => this.params().get('id') ?? '');
  private readonly repository = inject(PaymentRepository);
  private readonly permissions = inject(Permissions);
  protected readonly canManage = computed(() =>
    this.permissions.can('records.money.manage'),
  );
  protected readonly work = new Attempt(
    'That wasn’t saved. Try again in a moment.',
  );
  protected readonly record = inject(PaymentLoader).one(() => this.id());

  constructor() {
    describePage(() => ({
      title: 'Payment',
      description: 'One record: payment.',
      isPrivate: true,
    }));
  }

  protected async save(changes: Partial<Payment>): Promise<void> {
    await this.work.run(() =>
      this.repository.change(this.id(), changes as Partial<PaymentDraft>),
    );
    this.record.reload();
  }
}
