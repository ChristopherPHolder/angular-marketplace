import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCertificatesFakes } from '@marketplace/learning/certificates/testing';
import { CertificateCheckPage } from '../certificate-check-page/certificate-check-page';

describe(CertificateCheckPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Number on the certificate': 'Harbour',
      'Name on it': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it' }),
    );

    expect(
      await screen.findByText('We looked it up. The answer is below.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'learning/certificates/certificate-check' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Number on the certificate': 'Harbour',
      'Name on it': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check it' }),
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
        provideCertificatesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CertificateCheckPage);
    return api;
  }
});
