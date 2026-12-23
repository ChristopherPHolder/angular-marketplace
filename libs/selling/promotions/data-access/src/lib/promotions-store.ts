import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  PromotionLoader,
  PromotionRepository,
} from '@marketplace/entities/promotion/data-access';
import {
  Promotion,
  PromotionDraft,
  PromotionStatus,
} from '@marketplace/entities/promotion/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** What a seller gives, and to what it applies. The market's own promotions aren't among them. */
@Service()
export class PromotionsStore {
  private readonly loader = inject(PromotionLoader);
  private readonly repository = inject(PromotionRepository);
  private readonly inventory = inject(InventoryStore);
  private readonly version = signal(0);

  /** The seller's own, a page at a time. Loads again when something changed here. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Promotion> | undefined> {
    const found = this.loader.list(() => {
      const asked = request();
      return asked && { ...asked, side: 'selling' };
    });
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Promotion | undefined> {
    return this.loader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** Whoever starts one early means now, not its first day. */
  async move(
    { id, startsAt }: Promotion,
    status: PromotionStatus,
    now = new Date(),
  ): Promise<Promotion> {
    const isEarly = status === 'active' && Date.parse(startsAt) > now.getTime();
    return this.change(id, {
      status,
      ...(isEarly && { startsAt: now.toISOString() }),
    });
  }

  async create(draft: PromotionDraft): Promise<Promotion> {
    const promotion = await this.repository.create(draft);
    this.refresh();
    return promotion;
  }

  async change(
    id: string,
    changes: Partial<PromotionDraft>,
  ): Promise<Promotion> {
    const promotion = await this.repository.change(id, changes);
    this.refresh();
    return promotion;
  }

  /**
   * One that isn't out yet, written anew. A change can't take a code or a
   * limit away again, so this one makes way for the new one.
   */
  async replace(id: string, draft: PromotionDraft): Promise<Promotion> {
    const promotion = await this.repository.create(draft);
    await this.repository.remove(id);
    this.refresh();
    return promotion;
  }

  async remove(id: string): Promise<void> {
    await this.repository.remove(id);
    this.refresh();
  }

  /** What the seller has on offer, to see what a promotion does to it. */
  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.inventory.list(request);
  }

  private refresh(): void {
    this.version.update((version) => version + 1);
  }
}
