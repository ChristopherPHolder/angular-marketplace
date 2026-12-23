import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideUnitsFakes } from '@marketplace/organization/units/testing';
import { MoveAUnitPage } from '../move-a-unit-page/move-a-unit-page';

describe(MoveAUnitPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Unit: 'Harbour',
      'New parent': 'Harbour',
      'Effective from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
    );

    expect(
      await screen.findByText('Moved. Approval paths follow the new place.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'organization/units/move-a-unit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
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
      Unit: 'Harbour',
      'New parent': 'Harbour',
      'Effective from': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Move it' }),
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
        provideUnitsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MoveAUnitPage);
    return api;
  }
});
