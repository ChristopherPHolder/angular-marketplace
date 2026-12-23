import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePriceFloorsFakes } from '@marketplace/contract-pricing/price-floors/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RequestAFloorExceptionPage } from '../request-a-floor-exception-page/request-a-floor-exception-page';

describe(RequestAFloorExceptionPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Product number': 'Harbour',
      'Requested price': 5,
      Customer: 'Harbour',
      'Why it is worth it': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
    );

    expect(
      await screen.findByText('The request is with the pricing lead.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/price-floors/request-a-floor-exception',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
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
      'Product number': 'Harbour',
      'Requested price': 5,
      Customer: 'Harbour',
      'Why it is worth it': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Request it' }),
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
        providePriceFloorsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RequestAFloorExceptionPage);
    return api;
  }
});
