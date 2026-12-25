import { ResourceRef, Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { ListRequest, Page } from '@marketplace/core/api/util';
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
export class PromotionsStore extends KindStore<Promotion, PromotionDraft> {
  protected readonly domain = 'selling/promotions';
  protected readonly loader = inject(PromotionLoader);
  protected readonly repository = inject(PromotionRepository);
  protected override readonly always = { side: 'selling' } as const;
  private readonly inventory = inject(InventoryStore);

  /** Whoever starts one early means now, not its first day. */
  override async move(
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

  /** What the seller has on offer, to see what a promotion does to it. */
  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.inventory.list(request);
  }
}
