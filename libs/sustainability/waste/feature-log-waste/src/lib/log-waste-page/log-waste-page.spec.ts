import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWasteFakes } from '@marketplace/sustainability/waste/testing';
import { LogWastePage } from '../log-waste-page/log-waste-page';

describe(LogWastePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Site of origin': 'Harbour',
      'Waste type': 'Paper',
      'Weight in kilograms': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Log it' }),
    );

    expect(await screen.findByText('The weight is logged.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/waste/log-waste' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Log it' }),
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
      'Site of origin': 'Harbour',
      'Waste type': 'Paper',
      'Weight in kilograms': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Log it' }),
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
        provideWasteFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(LogWastePage);
    return api;
  }
});
