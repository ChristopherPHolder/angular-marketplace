import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { VenueEventLoader } from '@marketplace/entities/venue-event/data-access';

/** Companies with a stand. */
@Service()
export class ExhibitorsStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'venues/exhibitors';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  readonly venueEvents = moreOf(VenueEventLoader);
  readonly venueEvent = oneOf(VenueEventLoader);
}
