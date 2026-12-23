import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCostInputsFakes } from '@marketplace/contract-pricing/cost-inputs/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { UpdateCostsPage } from '../update-costs-page/update-costs-page';

describe(UpdateCostsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product number': 'Harbour',
      'New cost': 5,
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Update' }),
    );

    expect(
      await screen.findByText('Updated. Margins are recalculated.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'contract-pricing/cost-inputs/update-costs' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Update' }),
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
      'New cost': 5,
      'Valid from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Update' }),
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
        provideCostInputsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UpdateCostsPage);
    return api;
  }
});
