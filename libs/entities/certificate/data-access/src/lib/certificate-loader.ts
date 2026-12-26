import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { Certificate } from '@marketplace/entities/certificate/model';
import { CertificateRepository } from './certificate-repository';

/** Loads certificates for a page, and follows what is asked for. */
@Service()
export class CertificateLoader extends KindLoader<Certificate> {
  protected readonly repository = inject(CertificateRepository);
}
