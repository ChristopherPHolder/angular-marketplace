import type { DataSource } from '@marketplace/core/api/util';
import type {
  Payment,
  PaymentDraft,
} from '@marketplace/entities/payment/model';

/**
 * Whoever keeps payments: a source on our server, or the repository in
 * the browser that asks it. Rejects with an `ApiError`: 404 for one that
 * doesn't exist, 405 for what it can't do, 409 for a change that isn't allowed now.
 */
export interface PaymentSource extends DataSource<Payment, PaymentDraft> {
  /**
   * What this system can't do, so the button isn't shown. Without it, everything works.
   * Only sources say so: they know the payment the way their system does.
   */
  readonly cannot?: readonly ('create' | 'change' | 'remove')[];
}
