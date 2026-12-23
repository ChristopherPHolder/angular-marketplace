import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDeliveryRunsFakes } from '@marketplace/rentals/delivery-runs/testing';
import { AssignADriverPage } from '../assign-a-driver-page/assign-a-driver-page';

describe(AssignADriverPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Run name': 'Harbour', Driver: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
    );

    expect(await screen.findByText('The driver has the run.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/delivery-runs/assign-a-driver' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Run name': 'Harbour', Driver: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Assign' }),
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
        provideDeliveryRunsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AssignADriverPage);
    return api;
  }
});
