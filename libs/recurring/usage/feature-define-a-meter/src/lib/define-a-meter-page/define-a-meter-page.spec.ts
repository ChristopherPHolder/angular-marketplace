import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideUsageFakes } from '@marketplace/recurring/usage/testing';
import { DefineAMeterPage } from '../define-a-meter-page/define-a-meter-page';

describe(DefineAMeterPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Name: 'Harbour', Unit: 'Harbour', 'Price per unit': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the meter' }),
    );

    expect(
      await screen.findByText('The meter is ready to receive records.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/usage/define-a-meter' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the meter' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Name: 'Harbour', Unit: 'Harbour', 'Price per unit': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the meter' }),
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
        provideUsageFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DefineAMeterPage);
    return api;
  }
});
