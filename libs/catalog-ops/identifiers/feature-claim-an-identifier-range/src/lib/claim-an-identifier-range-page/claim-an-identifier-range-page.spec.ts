import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideIdentifiersFakes } from '@marketplace/catalog-ops/identifiers/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ClaimAnIdentifierRangePage } from '../claim-an-identifier-range-page/claim-an-identifier-range-page';

describe(ClaimAnIdentifierRangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Company prefix': 'Harbour',
      'First number': 'Harbour',
      'Last number': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Claim it' }),
    );

    expect(await screen.findByText('Your range is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/identifiers/claim-an-identifier-range' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Claim it' }),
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
      'Company prefix': 'Harbour',
      'First number': 'Harbour',
      'Last number': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Claim it' }),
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
        provideIdentifiersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ClaimAnIdentifierRangePage);
    return api;
  }
});
