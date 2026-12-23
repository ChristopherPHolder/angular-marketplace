import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAllocationPlanningFakes } from '@marketplace/planning/allocation-planning/testing';
import { TransferBetweenStoresPage } from '../transfer-between-stores-page/transfer-between-stores-page';

describe(TransferBetweenStoresPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Item moving': 'Harbour',
      'Sending shop': 'Harbour',
      'Receiving shop': 'Harbour',
      'How many units': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Order the transfer' }),
    );

    expect(await screen.findByText('The transfer is ordered.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'planning/allocation-planning/transfer-between-stores' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Order the transfer' }),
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
      'Item moving': 'Harbour',
      'Sending shop': 'Harbour',
      'Receiving shop': 'Harbour',
      'How many units': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Order the transfer' }),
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
        provideAllocationPlanningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TransferBetweenStoresPage);
    return api;
  }
});
