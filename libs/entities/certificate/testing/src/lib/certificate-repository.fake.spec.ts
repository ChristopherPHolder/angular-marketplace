import { TestBed } from '@angular/core/testing';
import { CertificateRepository } from '@marketplace/entities/certificate/data-access';
import { readCertificate } from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  provideCertificateRepositoryFake,
} from './certificate-repository.fake';
import { certificateMother } from './certificate.mother';

describe(CertificateRepositoryFake, () => {
  it('lists what it was given, in pages', async () => {
    const { repository } = createCertificateRepositoryFake();

    const page = await repository.list({ sort: 'id', page: 2, pageSize: 2 });

    expect(page).toMatchObject({
      items: [{ id: 'demo:3' }, { id: 'demo:4' }],
      total: 5,
      page: 2,
    });
  });

  it('keeps a new one, with an id of its own', async () => {
    const { repository, fake } = createCertificateRepositoryFake();

    const created = await repository.create(certificateMother.build());

    expect(fake.getCertificates()).toHaveLength(6);
    expect(await repository.get(created.id)).toEqual(created);
  });

  it('refuses a step that is not allowed', async () => {
    const { repository, fake } = createCertificateRepositoryFake();
    fake.setCertificates([certificateMother.build({ status: 'pending' })]);

    await expect(
      repository.change('demo:1', { status: 'expired' }),
    ).rejects.toMatchObject({ status: 409 });
    expect(
      await repository.change('demo:1', { status: 'valid' }),
    ).toMatchObject({ status: 'valid' });
  });

  it('fails on request', async () => {
    const { repository, fake } = createCertificateRepositoryFake();
    fake.refuse(503);

    await expect(repository.list()).rejects.toMatchObject({ status: 503 });
  });

  it('knows nothing about what was removed', async () => {
    const { repository } = createCertificateRepositoryFake();

    await repository.remove('demo:1');

    await expect(repository.get('demo:1')).rejects.toMatchObject({
      status: 404,
    });
    expect(await repository.find(['demo:2', 'demo:1'])).toMatchObject([
      { id: 'demo:2' },
    ]);
  });
});

describe('certificateMother', () => {
  it('makes complete ones that all differ', () => {
    const all = certificateMother.list(12);

    expect(all.map(readCertificate)).toEqual(all);
    expect(new Set(all.map(({ id }) => id)).size).toBe(12);
  });
});

function createCertificateRepositoryFake() {
  TestBed.configureTestingModule({
    providers: [provideCertificateRepositoryFake()],
  });
  const fake = TestBed.inject(CertificateRepositoryFake);
  fake.setCertificates(certificateMother.list(5));
  return { fake, repository: TestBed.inject(CertificateRepository) };
}
