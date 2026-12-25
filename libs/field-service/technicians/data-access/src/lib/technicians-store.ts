import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { User, UserDraft } from '@marketplace/entities/user/model';
import {
  UserLoader,
  UserRepository,
} from '@marketplace/entities/user/data-access';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';

/** The people who do the work on site. */
@Service()
export class TechniciansStore extends KindStore<User, UserDraft> {
  protected readonly domain = 'field-service/technicians';
  protected readonly loader = inject(UserLoader);
  protected readonly repository = inject(UserRepository);
  protected override readonly moves = ['active', 'invited', 'blocked'] as const;
  readonly certificates = moreOf(CertificateLoader);
  readonly certificate = oneOf(CertificateLoader);
}
