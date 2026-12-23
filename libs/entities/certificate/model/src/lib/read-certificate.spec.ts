import { readCertificate } from './read-certificate';
import { certificateWords, selectCertificates } from './select-certificates';
import type { Certificate } from './certificate';

const certificate: Certificate = {
  id: 'demo:1',
  status: 'pending',
  title: 'Electrical safety',
  kind: 'safety',
  holder: 'Harbour Supply',
  issuer: 'Eastmere Test Lab',
  issuedAt: '2026-03-09T12:00:00Z',
  expiresAt: '2026-03-09T12:00:00Z',
};

describe(readCertificate, () => {
  it('reads what we send, and nothing else', () => {
    expect(readCertificate({ ...certificate, surprise: true })).toEqual(
      certificate,
    );
  });

  it('refuses it without title', () => {
    expect(
      readCertificate({ ...certificate, title: undefined }),
    ).toBeUndefined();
    expect(
      readCertificate({ ...certificate, status: 'made-up' }),
    ).toBeUndefined();
    expect(readCertificate('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readCertificate({ ...certificate, fileName: Symbol() })).toEqual(
      certificate,
    );
  });
});

describe(selectCertificates, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...certificate,
      id: `demo:${id}`,
    }));
    const all = [certificate, ...others];

    expect(certificateWords(certificate)).toContain('Electrical safety');
    expect(
      selectCertificates(all, { text: 'electrical', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectCertificates(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectCertificates(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
