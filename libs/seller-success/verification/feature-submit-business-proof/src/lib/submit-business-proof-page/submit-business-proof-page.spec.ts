import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { CertificateRepositoryFake } from '@marketplace/entities/certificate/testing';
import { provideVerificationFakes } from '@marketplace/seller-success/verification/testing';
import { SubmitBusinessProofPage } from '../submit-business-proof-page/submit-business-proof-page';

describe(SubmitBusinessProofPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Title: 'Harbour',
      'Issued to': 'Harbour',
      'Issued by': 'Harbour',
      Kind: 'Safety',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ Issued: '2026-04-02', Expires: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit it' }),
    );

    expect(
      await screen.findByText('Received. We check it within two days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      TestBed.inject(CertificateRepositoryFake).getCertificates(),
    ).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(CertificateRepositoryFake).getCertificates()).toEqual(
      [],
    );
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Title: 'Harbour',
      'Issued to': 'Harbour',
      'Issued by': 'Harbour',
      Kind: 'Safety',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ Issued: '2026-04-02', Expires: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change In a few words' }),
    );

    await expect
      .poll(() =>
        screen.queryByRole('button', { name: 'Change In a few words' }),
      )
      .toBeNull();
    expect(
      screen.getByRole('heading', { name: 'In a few words' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(CertificateRepositoryFake).refuse(503);
    await screen.findByRole('heading', { name: 'In a few words' });
    await fillInForm({
      Title: 'Harbour',
      'Issued to': 'Harbour',
      'Issued by': 'Harbour',
      Kind: 'Safety',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Money and dates' });
    await fillInForm({ Issued: '2026-04-02', Expires: '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideVerificationFakes({ certificates: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(SubmitBusinessProofPage);
  }
});
