import { ResourceRef, Service, inject } from '@angular/core';
import { ListRequest, Page } from '@marketplace/core/api/util';
import { CertificateLoader } from '@marketplace/entities/certificate/data-access';
import { Certificate } from '@marketplace/entities/certificate/model';
import { CoverLoader } from '@marketplace/entities/cover/data-access';
import { Cover } from '@marketplace/entities/cover/model';

/** Finds what the certificates of cover of a page show. */
@Service()
export class CertificatesOfCoverStore {
  private readonly certificatesLoader = inject(CertificateLoader);
  private readonly coversLoader = inject(CoverLoader);

  certificates(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Certificate> | undefined> {
    return this.certificatesLoader.list(request);
  }

  certificate(
    id: () => string | undefined,
  ): ResourceRef<Certificate | undefined> {
    return this.certificatesLoader.one(id);
  }

  covers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Cover> | undefined> {
    return this.coversLoader.list(request);
  }

  cover(id: () => string | undefined): ResourceRef<Cover | undefined> {
    return this.coversLoader.one(id);
  }
}
