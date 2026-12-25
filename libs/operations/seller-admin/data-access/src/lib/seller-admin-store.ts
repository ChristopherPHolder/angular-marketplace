import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Seller, SellerDraft } from '@marketplace/entities/seller/model';
import {
  SellerLoader,
  SellerRepository,
} from '@marketplace/entities/seller/data-access';
import { PeopleStore } from '@marketplace/operations/people/data-access';

/** Looking after sellers. */
@Service()
export class SellerAdminStore extends KindStore<Seller, SellerDraft> {
  protected readonly domain = 'operations/seller-admin';
  protected readonly loader = inject(SellerLoader);
  protected readonly repository = inject(SellerRepository);
  protected override readonly moves = ['active', 'blocked'] as const;
  protected override readonly leavesTracesIn = [inject(PeopleStore)];
}
