import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCatalogOfRewardsFakes } from '@marketplace/rewards/catalog-of-rewards/testing';
import { RestockARewardPage } from '../restock-a-reward-page/restock-a-reward-page';

describe(RestockARewardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Reward title': 'Harbour', 'How many more': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add stock' }),
    );

    expect(await screen.findByText('More are available now.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rewards/catalog-of-rewards/restock-a-reward' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add stock' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Reward title': 'Harbour', 'How many more': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add stock' }),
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
        provideCatalogOfRewardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RestockARewardPage);
    return api;
  }
});
