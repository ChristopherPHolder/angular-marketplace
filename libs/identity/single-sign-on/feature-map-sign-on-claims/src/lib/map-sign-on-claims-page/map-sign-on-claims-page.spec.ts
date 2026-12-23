import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSingleSignOnFakes } from '@marketplace/identity/single-sign-on/testing';
import { MapSignOnClaimsPage } from '../map-sign-on-claims-page/map-sign-on-claims-page';

describe(MapSignOnClaimsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Provider name': 'Harbour',
      'Claim for the e-mail': 'Harbour',
      'Claim for the name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the claims' }),
    );

    expect(
      await screen.findByText('The claims are used at the next sign-in.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'identity/single-sign-on/map-sign-on-claims' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the claims' }),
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
      'Provider name': 'Harbour',
      'Claim for the e-mail': 'Harbour',
      'Claim for the name': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the claims' }),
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
        provideSingleSignOnFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MapSignOnClaimsPage);
    return api;
  }
});
