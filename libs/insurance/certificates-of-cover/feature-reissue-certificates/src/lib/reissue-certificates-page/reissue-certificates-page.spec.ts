import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCertificatesOfCoverFakes } from '@marketplace/insurance/certificates-of-cover/testing';
import { ReissueCertificatesPage } from '../reissue-certificates-page/reissue-certificates-page';

describe(ReissueCertificatesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Cover numbers': 'Close to the water, if possible',
      Why: 'Wrong name',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reissue' }),
    );

    expect(
      await screen.findByText('Corrected certificates are on their way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'insurance/certificates-of-cover/reissue-certificates' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reissue' }),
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
      'Cover numbers': 'Close to the water, if possible',
      Why: 'Wrong name',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reissue' }),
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
        provideCertificatesOfCoverFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReissueCertificatesPage);
    return api;
  }
});
