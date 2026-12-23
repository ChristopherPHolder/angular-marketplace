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
  ProductFootprintSeed,
  provideProductFootprintFakes,
} from '@marketplace/sustainability/product-footprint/testing';
import { ProductFootprintsPage } from '../product-footprints-page/product-footprints-page';

describe(ProductFootprintsPage, () => {
  it('shows what there is', async () => {
    const certificates = certificateMother.list(3, {});
    await openPage({ certificates });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Product footprints',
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

  it('does the same with several at once', async () => {
    await openPage({
      certificates: certificateMother.list(2, { status: 'pending' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept as valid (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CertificateRepositoryFake)
          .getCertificates()
          .map(({ status }) => status),
      )
      .toEqual(['valid', 'valid']);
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
    seed: ProductFootprintSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideProductFootprintFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProductFootprintsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CertificateRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
