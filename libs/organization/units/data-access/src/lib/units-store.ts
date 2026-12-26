import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { Company, CompanyDraft } from '@marketplace/entities/company/model';
import {
  CompanyLoader,
  CompanyRepository,
} from '@marketplace/entities/company/data-access';
import { AddressLoader } from '@marketplace/entities/address/data-access';

/** The parts of a company that buy. */
@Service()
export class UnitsStore extends KindStore<Company, CompanyDraft> {
  protected readonly domain = 'organization/units';
  protected readonly loader = inject(CompanyLoader);
  protected readonly repository = inject(CompanyRepository);
  protected override readonly moves = ['active', 'paused'] as const;
  readonly addresses = moreOf(AddressLoader);
  readonly address = oneOf(AddressLoader);
}
