import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDispatchFakes } from '@marketplace/field-service/dispatch/testing';
import { SwapTechniciansPage } from '../swap-technicians-page/swap-technicians-page';

describe(SwapTechniciansPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'First technician': 'Harbour',
      'Second technician': 'Harbour',
      'Day affected': '2026-04-02',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Swap' }));

    expect(await screen.findByText('The routes are exchanged.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/dispatch/swap-technicians' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Swap' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'First technician': 'Harbour',
      'Second technician': 'Harbour',
      'Day affected': '2026-04-02',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Swap' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideDispatchFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SwapTechniciansPage);
    return api;
  }
});
