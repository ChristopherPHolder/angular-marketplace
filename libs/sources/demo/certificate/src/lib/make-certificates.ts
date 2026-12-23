import type { DemoStart } from '@marketplace/sources/demo/connection';
import { type Chance } from '@marketplace/sources/made-up/world';
import type { Certificate } from '@marketplace/entities/certificate/model';

/** Without what is worked out each time: names that follow from the rest. */
export type CertificateRecord = Omit<Certificate, 'companyName'>;

/** Certificates on the first day, the same ones every time the server starts. */
export function makeCertificates(
  demo: DemoStart,
  chance: Chance,
): readonly CertificateRecord[] {
  const KINDS = [
    ['Electrical safety', 'safety'],
    ['Tax exemption', 'tax'],
    ['Proof of origin', 'origin'],
    ['Proof of authenticity', 'authenticity'],
  ] as const;
  return count(80, (number) => {
    const status = chance.weighted({
      pending: 2,
      valid: 7,
      expired: 2,
      revoked: 1,
    });
    const isOfCompany = chance.happens(0.6);
    const holder = chance.pick(demo.world.company.companies);
    const [title, kind] = chance.pick(KINDS);
    return {
      id: `demo:${number}`,
      title: `${title} ${number}`,
      status,
      kind,
      holder: isOfCompany ? holder.name : chance.pick(demo.world.people).name,
      companyId: isOfCompany ? holder.id : undefined,
      issuer: chance.pick([
        'Eastmere Test Lab',
        'Port Alder Chamber',
        'Northfield Office',
      ]),
      issuedAt: demo.at(-chance.between(100, 600)),
      expiresAt: demo.at(
        status === 'expired' ? -chance.between(1, 60) : chance.between(1, 600),
      ),
      fileName: chance.happens(0.8) ? `certificate-${number}.pdf` : undefined,
    };
  });
}

const count = <T>(length: number, make: (number: number) => T): readonly T[] =>
  Array.from({ length }, (_, index) => make(index + 1));
