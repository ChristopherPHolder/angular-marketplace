import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BalanceStore } from '@marketplace/earnings/balance/data-access';
import {
  PayoutLoader,
  PayoutRepository,
} from '@marketplace/entities/payout/data-access';
import { Payout, PayoutDraft } from '@marketplace/entities/payout/model';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Money before the sale. */
@Service()
export class SellerCreditStore {
  private readonly payoutsLoader = inject(PayoutLoader);
  private readonly repository = inject(PayoutRepository);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly balance = inject(BalanceStore);
  private readonly version = signal(0);

  /** Payouts, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Payout> | undefined> {
    const found = this.payoutsLoader.list(() => {
      const asked = request();
      return asked && { side: 'selling', ...asked };
    });
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Payout | undefined> {
    return this.payoutsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'scheduled' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  async schedule(draft: PayoutDraft): Promise<Payout> {
    const payout = await this.repository.create(draft);
    this.refresh();
    return payout;
  }

  async change(id: string, changes: Partial<PayoutDraft>): Promise<Payout> {
    const payout = await this.repository.change(id, changes);
    this.refresh();
    return payout;
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.balance.refresh();
  }

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `credit-application`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `earnings/seller-credit/${what}`,
        about,
        answers,
      },
    );
    this.refresh();
    return sent;
  }
}
