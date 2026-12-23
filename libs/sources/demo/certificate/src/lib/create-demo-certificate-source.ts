import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { CertificateSource } from '@marketplace/entities/certificate/contract';
import {
  Certificate,
  CertificateDraft,
  canCertificateBecome,
  certificateTitle,
  selectCertificates,
  certificateProblem,
} from '@marketplace/entities/certificate/model';

import { CertificateRecord, makeCertificates } from './make-certificates';

/** Certificates that live in memory. What people change stays until the server stops. */
export function createDemoCertificateSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): CertificateSource {
  const demo = connection.market(market);

  const settle = (item: CertificateRecord): Certificate => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.table<Certificate>(
    'certificate',
    certificateTitle,
    (start, chance) => makeCertificates(start, chance).map(settle),
  );

  return demoSource<Certificate, CertificateDraft, CertificateRecord>({
    label: 'certificate',
    table,
    select: selectCertificates,
    begin: (draft, id) => ({ status: 'pending', ...draft, id }),
    settle,

    canBecome: canCertificateBecome,
    problem: (after) => certificateProblem(after),
  });
}
