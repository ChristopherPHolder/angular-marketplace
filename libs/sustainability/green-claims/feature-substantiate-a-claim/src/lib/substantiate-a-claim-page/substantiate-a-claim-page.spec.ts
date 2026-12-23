import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideGreenClaimsFakes } from '@marketplace/sustainability/green-claims/testing';
import { SubstantiateAClaimPage } from '../substantiate-a-claim-page/substantiate-a-claim-page';

describe(SubstantiateAClaimPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Exact wording': 'Harbour',
      'Evidence link': 'https://harbour.example/file',
      'Valid until': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the evidence' }),
    );

    expect(
      await screen.findByText('The claim is up for review.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/green-claims/substantiate-a-claim',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the evidence' }),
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
      'Exact wording': 'Harbour',
      'Evidence link': 'https://harbour.example/file',
      'Valid until': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the evidence' }),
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
        provideGreenClaimsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SubstantiateAClaimPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
