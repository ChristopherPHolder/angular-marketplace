import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMatchingFakes } from '@marketplace/catalog-ops/matching/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ConfirmAMatchPage } from '../confirm-a-match-page/confirm-a-match-page';

describe(ConfirmAMatchPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Offer title': 'Harbour',
      'Product number': 'Harbour',
      Verdict: 'Same product',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the decision' }),
    );

    expect(
      await screen.findByText('Saved. The offer is linked.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'catalog-ops/matching/confirm-a-match', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the decision' }),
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
      'Offer title': 'Harbour',
      'Product number': 'Harbour',
      Verdict: 'Same product',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the decision' }),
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
        provideMatchingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConfirmAMatchPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
