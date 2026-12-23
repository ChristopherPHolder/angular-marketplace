import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideIncomingFakes } from '@marketplace/quality/incoming/testing';
import { InspectADeliveryPage } from '../inspect-a-delivery-page/inspect-a-delivery-page';

describe(InspectADeliveryPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Delivery number': 'Harbour',
      'Pieces checked': 5,
      'Pieces faulty': 5,
      Verdict: 'Accept',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the result' }),
    );

    expect(await screen.findByText('The result is recorded.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/incoming/inspect-a-delivery' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the result' }),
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
      'Delivery number': 'Harbour',
      'Pieces checked': 5,
      'Pieces faulty': 5,
      Verdict: 'Accept',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the result' }),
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
        provideIncomingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(InspectADeliveryPage);
    return api;
  }
});
