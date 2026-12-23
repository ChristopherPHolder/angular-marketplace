import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCircularFakes } from '@marketplace/sustainability/circular/testing';
import { AcceptATradedItemPage } from '../accept-a-traded-item-page/accept-a-traded-item-page';

describe(AcceptATradedItemPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Offer reference': 'Harbour',
      'Condition on arrival': 'Like new',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
    );

    expect(await screen.findByText('The item is taken in.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/circular/accept-a-traded-item',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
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
      'Offer reference': 'Harbour',
      'Condition on arrival': 'Like new',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept it' }),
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
        provideCircularFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AcceptATradedItemPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
