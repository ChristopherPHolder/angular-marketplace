import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideTiersFakes } from '@marketplace/contract-pricing/tiers/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SimulateATierChangePage } from '../simulate-a-tier-change-page/simulate-a-tier-change-page';

describe(SimulateATierChangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product number': 'Harbour',
      'New step quantity': 5,
      'New step price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
    );

    expect(
      await screen.findByText('Here is what would change.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/tiers/simulate-a-tier-change' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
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
      'Product number': 'Harbour',
      'New step quantity': 5,
      'New step price': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Simulate' }),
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
        provideTiersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SimulateATierChangePage);
    return api;
  }
});
