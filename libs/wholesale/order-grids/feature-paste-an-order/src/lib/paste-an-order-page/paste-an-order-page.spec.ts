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
import { provideOrderGridsFakes } from '@marketplace/wholesale/order-grids/testing';
import { PasteAnOrderPage } from '../paste-an-order-page/paste-an-order-page';

describe(PasteAnOrderPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Article, variant and quantity on each row':
        'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check the lines' }),
    );

    expect(
      await screen.findByText(
        'We read your lines. Look over the result before you confirm.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'wholesale/order-grids/paste-an-order', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Check the lines' }),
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
      'Article, variant and quantity on each row':
        'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Check the lines' }),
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
        provideOrderGridsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PasteAnOrderPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
