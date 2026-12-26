import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Certificate,
  CERTIFICATE_KIND,
  CertificateDraft,
  certificateProblem,
} from '@marketplace/entities/certificate/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { CertificateRecord, makeCertificates } from './make-certificates';

/** Certificates that live in memory. What people change stays until the server stops. */
export function createDemoCertificateSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Certificate, CertificateDraft> {
  const demo = connection.market(market);

  const settle = (item: CertificateRecord): Certificate => ({
    ...item,
    companyName: item.companyId
      ? demo.nameOf('company', item.companyId)
      : undefined,
  });
  const table = demo.tableOf(CERTIFICATE_KIND, makeCertificates, settle);

  return demoSource<Certificate, CertificateDraft, CertificateRecord>({
    kind: CERTIFICATE_KIND,
    table,
    begin: (draft, id) => ({ status: 'pending', ...draft, id }),
    settle,
    problem: (after) => certificateProblem(after),
  });
}
