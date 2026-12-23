import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideNewProductsFakes } from '@marketplace/planning/new-products/testing';
import { ForecastANewProductPage } from '../forecast-a-new-product-page/forecast-a-new-product-page';

describe(ForecastANewProductPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'New item name': 'Harbour',
      'Similar item': 'Harbour',
      'First month units': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the estimate' }),
    );

    expect(await screen.findByText('The estimate is saved.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/new-products/forecast-a-new-product' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the estimate' }),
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
      'New item name': 'Harbour',
      'Similar item': 'Harbour',
      'First month units': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the estimate' }),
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
        provideNewProductsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ForecastANewProductPage);
    return api;
  }
});
