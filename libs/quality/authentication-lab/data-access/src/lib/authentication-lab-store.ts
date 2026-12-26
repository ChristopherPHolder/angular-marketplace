import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Item, ItemDraft } from '@marketplace/entities/item/model';
import {
  ItemLoader,
  ItemRepository,
} from '@marketplace/entities/item/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** Checking that goods are genuine. */
@Service()
export class AuthenticationLabStore extends KindStore<Item, ItemDraft> {
  protected readonly domain = 'quality/authentication-lab';
  protected readonly loader = inject(ItemLoader);
  protected readonly repository = inject(ItemRepository);
  protected override readonly moves = [
    'review',
    'approved',
    'retired',
  ] as const;
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
