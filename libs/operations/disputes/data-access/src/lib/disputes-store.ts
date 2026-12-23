import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  resource,
  signal,
} from '@angular/core';
import { RecordEntry, RecordHistories } from '@marketplace/core/activity/util';
import {
  ApiClient,
  ListRequest,
  Page,
  reloadOn,
} from '@marketplace/core/api/util';
import { SavedSettings } from '@marketplace/core/configuration/data-access';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  ClaimLoader,
  ClaimRepository,
} from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import { OrderRepository } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { ShipmentRepository } from '@marketplace/entities/shipment/data-access';
import {
  DisputeDecision,
  DisputeRules,
  Fact,
  factsOf,
  readDisputeRules,
} from '@marketplace/operations/disputes/util';

/** What helps to decide besides the claim itself. */
export interface DisputeFile {
  readonly order: Order | undefined;
  readonly facts: readonly Fact[];
  /** What both sides wrote since, the oldest first. */
  readonly said: readonly RecordEntry[];
}

const RULES_PAGE = 'operations/disputes/dispute-rules';
const DAY = 86_400_000;
/** So long has somebody to answer us. */
const DAYS_TO_ANSWER = 3;

/** Buyers and sellers who don't agree. */
@Service()
export class DisputesStore {
  private readonly loader = inject(ClaimLoader);
  private readonly claims = inject(ClaimRepository);
  private readonly orders = inject(OrderRepository);
  private readonly shipments = inject(ShipmentRepository);
  private readonly histories = inject(RecordHistories);
  private readonly settings = inject(SavedSettings);
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return reloadOn(this.loader.list(request), this.version);
  }

  /** How many there are, such as `count({ status: 'escalated' })`. */
  count(filters: Readonly<Record<string, string>>): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  one(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return reloadOn(this.loader.one(id), this.version);
  }

  /** Everything we know about it, put together. */
  file(claim: () => Claim | undefined): ResourceRef<DisputeFile | undefined> {
    return resource({
      params: claim,
      loader: async ({ params }) => {
        const { id, orderId, openedById } = params;
        const [[order], shipments, claims, history, rules] = await Promise.all([
          this.orders.find([orderId]),
          this.shipments.list({ filters: { orderId } }),
          this.claims.list({ filters: { openedById }, pageSize: 100 }),
          this.histories.of({ entities: 'claims', id }),
          this.settings.read(RULES_PAGE),
        ]);
        return {
          order,
          facts: factsOf({
            claim: params,
            shipments: shipments.items,
            claims: claims.items,
            rules: readDisputeRules(rules),
            now: Date.now(),
          }),
          said: history
            .filter(({ kind }) => kind === 'said')
            .toSorted((a, b) => a.at.localeCompare(b.at)),
        };
      },
    });
  }

  /** The server moves the money and tells both sides. */
  async decide({ id }: Claim, decision: DisputeDecision): Promise<void> {
    const { market } = this.market.configuration();
    await this.api.post(
      `markets/${market}/areas/operations/disputes/decisions/${encodeURIComponent(id)}`,
      decision,
    );
    this.refresh();
  }

  /** Both sides read the question. Only one of them has to answer. */
  async ask(
    { id }: Claim,
    side: 'buyer' | 'seller',
    question: string,
  ): Promise<void> {
    await this.histories.say({ entities: 'claims', id }, question);
    await this.claims.change(id, {
      status: `waiting-for-${side}`,
      answerBy: new Date(Date.now() + DAYS_TO_ANSWER * DAY).toISOString(),
    });
    this.refresh();
  }

  rules(): ResourceRef<DisputeRules | undefined> {
    return resource({
      id: `dispute-rules:${this.market.configuration().market}`,
      loader: async () =>
        readDisputeRules(await this.settings.read(RULES_PAGE)),
    });
  }

  async saveRules(rules: DisputeRules): Promise<DisputeRules> {
    return readDisputeRules(await this.settings.save(RULES_PAGE, { ...rules }));
  }

  refresh(): void {
    this.version.update((version) => version + 1);
  }
}
