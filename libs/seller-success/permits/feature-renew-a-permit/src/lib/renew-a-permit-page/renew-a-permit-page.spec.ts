import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  CertificateRepositoryFake,
  certificateMother,
} from '@marketplace/entities/certificate/testing';
import { providePermitsFakes } from '@marketplace/seller-success/permits/testing';
import { RenewAPermitPage } from '../renew-a-permit-page/renew-a-permit-page';

describe(RenewAPermitPage, () => {
  it('starts with what is there, and changes it', async () => {
    openPage();
    await expect
      .poll(
        () =>
          (
            screen.queryByLabelText(
              /^Title(?!\s*\w)/,
            ) as HTMLInputElement | null
          )?.value,
      )
      .toBe(ONE.title);

    await fillInForm({ Title: 'Something better' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Renew it' }),
    );

    expect(await screen.findByText('The permit is renewed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      TestBed.inject(CertificateRepositoryFake).getCertificates(),
    ).toMatchObject([{ title: 'Something better' }]);
  });

  it('says so when somebody else was quicker', async () => {
    openPage();
    await screen.findByRole('button', { name: 'Renew it' });
    TestBed.inject(CertificateRepositoryFake).refuse(409);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Renew it' }),
    );

    expect(
      await screen.findByText(/Somebody changed this in the meantime/),
    ).toBeInstanceOf(HTMLElement);
  });

  const ONE = certificateMother.build({ id: 'demo:4' });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        providePermitsFakes({ certificates: [ONE] }),
        provideApiClientFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: ONE.id })) },
        },
      ],
    });
    TestBed.createComponent(RenewAPermitPage);
  }
});
