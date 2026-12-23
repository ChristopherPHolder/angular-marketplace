import { ResourceRef, Service, inject, signal } from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Listing } from '@marketplace/entities/listing/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';

/** The shop of whoever is signed in, and what stands in its window. */
@Service()
export class ShopfrontStore {
  private readonly loader = inject(SellerLoader);
  private readonly repository = inject(SellerRepository);
  private readonly inventory = inject(InventoryStore);
  private readonly version = signal(0);

  /** A page with one seller, or none for somebody who doesn't sell yet. */
  own(): ResourceRef<Page<Seller> | undefined> {
    const found = this.loader.list(() => ({ side: 'selling', pageSize: 1 }));
    return reloadOn(found, this.version);
  }

  async save(id: string, changes: Partial<SellerDraft>): Promise<Seller> {
    const seller = await this.repository.change(id, changes);
    this.version.update((version) => version + 1);
    return seller;
  }

  /** What the seller has on offer. */
  listings(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Listing> | undefined> {
    return this.inventory.list(request);
  }

  /** What stands in the window, in this order. */
  featured(
    ids: () => readonly string[],
  ): ResourceRef<readonly Listing[] | undefined> {
    return this.inventory.many(ids);
  }
}
