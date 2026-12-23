import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  CertificateStatus,
  certificateTitle,
} from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import { provideProductFootprintFakes } from '@marketplace/sustainability/product-footprint/testing';
import { ProductFootprintPage } from '../product-footprint-page/product-footprint-page';

describe(ProductFootprintPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(certificateTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(certificateTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(certificateTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'pending' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept as valid' }),
    );

    await expect
      .poll(() => fake.getCertificates())
      .toMatchObject([{ status: 'valid' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Issued')).length).toBeGreaterThan(0);
  });

  const ONE = certificateMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: CertificateStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideProductFootprintFakes({ certificates: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(CertificateRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ProductFootprintPage);
    return fake;
  }
});
