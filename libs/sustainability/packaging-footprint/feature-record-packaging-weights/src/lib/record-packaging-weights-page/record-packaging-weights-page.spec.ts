import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePackagingFootprintFakes } from '@marketplace/sustainability/packaging-footprint/testing';
import { RecordPackagingWeightsPage } from '../record-packaging-weights-page/record-packaging-weights-page';

describe(RecordPackagingWeightsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Material: 'Cardboard',
      'Kilograms used': 5,
      'Quarter ending': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the weights' }),
    );

    expect(await screen.findByText('The weights are saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/packaging-footprint/record-packaging-weights',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the weights' }),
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
      Material: 'Cardboard',
      'Kilograms used': 5,
      'Quarter ending': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the weights' }),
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
        providePackagingFootprintFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RecordPackagingWeightsPage);
    return api;
  }
});
