import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { ClaimLoader } from '@marketplace/entities/claim/data-access';
import { Claim } from '@marketplace/entities/claim/model';
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';

/** Finds what the home of a page show. */
@Service()
export class HomeStore {
  private readonly coversLoader = inject(CoverLoader);
  private readonly claimsLoader = inject(ClaimLoader);

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }

  claims(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Claim> | undefined> {
    return this.claimsLoader.list(request);
  }

  claim(id: () => string | undefined): ResourceRef<Claim | undefined> {
    return this.claimsLoader.one(id);
  }
}
