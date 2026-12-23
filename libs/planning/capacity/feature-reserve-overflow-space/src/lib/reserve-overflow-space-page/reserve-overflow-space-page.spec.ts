import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCapacityFakes } from '@marketplace/planning/capacity/testing';
import { ReserveOverflowSpacePage } from '../reserve-overflow-space-page/reserve-overflow-space-page';

describe(ReserveOverflowSpacePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Near which site?': 'Harbour',
      'From date': '2026-04-02',
      'To date': '2026-04-02',
      'Pallets needed': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
    );

    expect(
      await screen.findByText('We ask for the space and confirm.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/capacity/reserve-overflow-space' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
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
      'Near which site?': 'Harbour',
      'From date': '2026-04-02',
      'To date': '2026-04-02',
      'Pallets needed': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reserve it' }),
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
        provideCapacityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReserveOverflowSpacePage);
    return api;
  }
});
