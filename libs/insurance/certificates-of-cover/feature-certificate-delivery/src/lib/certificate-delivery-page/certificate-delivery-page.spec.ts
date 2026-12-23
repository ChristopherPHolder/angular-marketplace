import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Cover, coverTitle } from '@marketplace/entities/cover/model';
import {
  CoverRepositoryFake,
  coverMother,
} from '@marketplace/entities/cover/testing';
import {
  CertificatesOfCoverSeed,
  provideCertificatesOfCoverFakes,
} from '@marketplace/insurance/certificates-of-cover/testing';
import { CertificateDeliveryPage } from '../certificate-delivery-page/certificate-delivery-page';

describe(CertificateDeliveryPage, () => {
  it('shows the newest', async () => {
    openPage({ covers: [coverMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          coverTitle(coverMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ covers: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(coverTitle(coverMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Cover certificates/ })
      ).getAttribute('href'),
    ).toBe('/wheels/insurance/certificates-of-cover');
  });

  function openPage(seed: CertificatesOfCoverSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCertificatesOfCoverFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CoverRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CertificateDeliveryPage);
    return fake;
  }
});
