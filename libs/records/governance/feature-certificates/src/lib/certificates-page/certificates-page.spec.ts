import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { certificateTitle } from '@marketplace/entities/certificate/model';
import {
  certificateMother,
  provideCertificateRepositoryFake,
  CertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { CertificatesPage } from './certificates-page';

describe(CertificatesPage, () => {
  it('shows what there is', async () => {
    const one = certificateMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCertificateRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CertificateRepositoryFake).setCertificates([one]);
    TestBed.createComponent(CertificatesPage);

    expect(
      (await screen.findAllByText(certificateTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
