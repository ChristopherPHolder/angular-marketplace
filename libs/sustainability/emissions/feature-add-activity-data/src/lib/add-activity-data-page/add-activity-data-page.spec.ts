import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEmissionsFakes } from '@marketplace/sustainability/emissions/testing';
import { AddActivityDataPage } from '../add-activity-data-page/add-activity-data-page';

describe(AddActivityDataPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Source: 'Electricity',
      'Amount used': 5,
      'Month of use': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(await screen.findByText('The data is counted in.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/emissions/add-activity-data' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Source: 'Electricity',
      'Amount used': 5,
      'Month of use': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add it' }),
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
        provideEmissionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AddActivityDataPage);
    return api;
  }
});
