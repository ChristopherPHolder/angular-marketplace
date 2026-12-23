import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSupplyFakes } from '@marketplace/planning/supply/testing';
import { ExpediteSupplyPage } from '../expedite-supply-page/expedite-supply-page';

describe(ExpediteSupplyPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Purchase order number': 'Harbour',
      'Needed at the latest': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to expedite' }),
    );

    expect(
      await screen.findByText('The supplier is asked to hurry.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/supply/expedite-supply' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to expedite' }),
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
      'Purchase order number': 'Harbour',
      'Needed at the latest': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask to expedite' }),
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
        provideSupplyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ExpediteSupplyPage);
    return api;
  }
});
