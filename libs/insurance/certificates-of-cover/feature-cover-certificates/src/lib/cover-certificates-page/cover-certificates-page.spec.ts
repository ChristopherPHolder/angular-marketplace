import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { certificateTitle } from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import {
  CertificatesOfCoverSeed,
  provideCertificatesOfCoverFakes,
} from '@marketplace/insurance/certificates-of-cover/testing';
import { CoverCertificatesPage } from '../cover-certificates-page/cover-certificates-page';

describe(CoverCertificatesPage, () => {
  it('shows what there is', async () => {
    const certificates = certificateMother.list(3, {});
    await openPage({ certificates });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Cover certificates',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(certificateTitle(certificates[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      certificates: [
        certificateMother.build({ id: 'demo:1', title: 'Lantern' }),
        certificateMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ certificates: certificateMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const certificates = certificateMother.list(1, {});
    await openPage({ certificates }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CertificateRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(certificateTitle(certificates[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ certificates: certificateMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(
        () =>
          TestBed.inject(CertificateRepositoryFake).getCertificates().length,
      )
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = certificateMother.list(2);
    await openPage(
      {
        certificates: [
          { ...first, status: 'pending' },
          { ...second, status: 'valid' },
        ],
      },
      '?status=valid',
    );

    expect(
      (await screen.findAllByText(certificateTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(certificateTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CertificatesOfCoverSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCertificatesOfCoverFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CoverCertificatesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CertificateRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
