import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { certificateTitle } from '@marketplace/entities/certificate/model';
import {
  certificateMother,
  provideCertificateRepositoryFake,
  CertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { CertificateRecordPage } from './certificate-record-page';

describe(CertificateRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = certificateMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCertificateRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CertificateRepositoryFake).setCertificates([one]);
    TestBed.createComponent(CertificateRecordPage);

    expect(
      (await screen.findAllByText(certificateTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
