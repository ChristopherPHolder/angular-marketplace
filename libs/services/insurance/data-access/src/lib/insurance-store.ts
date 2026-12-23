import { ResourceRef, Service, inject } from '@angular/core';
import { Listing } from '@marketplace/entities/listing/model';
import { Quote } from '@marketplace/entities/quote/model';
import {
  Damage,
  InsuranceChoice,
  Policy,
} from '@marketplace/services/insurance/util';
import {
  OfferRequest,
  ServiceDesk,
} from '@marketplace/services/overview/data-access';

export type DamageReport = Omit<Damage, 'id' | 'pays'>;

/** Covers people ask for, and what happened to those who have one. */
@Service()
export class InsuranceStore {
  private readonly desk = inject(ServiceDesk);
  private readonly request = inject(OfferRequest);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.desk.listing(id);
  }

  offer(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.desk.offer(id);
  }

  policy(id: () => string | undefined): ResourceRef<Policy | undefined> {
    return this.desk.file<Policy>(id);
  }

  /** Opens the offer when there is one. */
  ask(choice: InsuranceChoice, listingId?: string): Promise<void> {
    return this.request.open('insurance', { ...choice }, listingId);
  }

  /** The insurance answers with what it pays. */
  report(policyId: string, damage: DamageReport): Promise<Policy> {
    return this.desk.send<Policy>(`files/${policyId}/damages`, damage);
  }
}
