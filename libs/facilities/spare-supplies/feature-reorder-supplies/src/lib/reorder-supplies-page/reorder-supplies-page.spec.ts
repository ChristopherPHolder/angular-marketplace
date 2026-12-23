import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSpareSuppliesFakes } from '@marketplace/facilities/spare-supplies/testing';
import { ReorderSuppliesPage } from '../reorder-supplies-page/reorder-supplies-page';

describe(ReorderSuppliesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Article: 'Harbour',
      Quantity: 5,
      'Deliver to': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reorder' }),
    );

    expect(await screen.findByText('The order is prepared.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/spare-supplies/reorder-supplies' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Reorder' }),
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
      Article: 'Harbour',
      Quantity: 5,
      'Deliver to': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Reorder' }),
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
        provideSpareSuppliesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ReorderSuppliesPage);
    return api;
  }
});
