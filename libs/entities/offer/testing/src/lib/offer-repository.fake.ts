import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { OfferRepository } from '@marketplace/entities/offer/data-access';
import {
  Offer,
  OfferDraft,
  canOfferBecome,
  selectOffers,
} from '@marketplace/entities/offer/model';
import { offerMother } from './offer.mother';

/**
 * Keeps offers in memory and really lists, finds and changes them.
 * Tell it what there is with `setOffers()`.
 */
@Service({ autoProvided: false })
export class OfferRepositoryFake
  implements Pick<OfferRepository, keyof OfferRepository>
{
  private items: readonly Offer[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setOffers(items: readonly Offer[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getOffers(): readonly Offer[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Offer>> {
    this.check();
    return selectOffers(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Offer[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Offer> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no offer ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: OfferDraft): Promise<Offer> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = offerMother.build({ status: 'open', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<OfferDraft>): Promise<Offer> {
    const before = await this.get(id);
    if (changes.status && !canOfferBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideOfferRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    OfferRepositoryFake,
    { provide: OfferRepository, useExisting: OfferRepositoryFake },
  ]);
}
