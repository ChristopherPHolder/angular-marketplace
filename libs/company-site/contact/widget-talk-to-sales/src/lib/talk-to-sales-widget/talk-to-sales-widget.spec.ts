import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { TalkToSalesWidget } from './talk-to-sales-widget';

describe(TalkToSalesWidget, () => {
  it('sends what somebody needs, and says what happens next', async () => {
    const received = mountForm();

    await fillInForm({
      'Name of the company': 'Hale and daughters',
      'How much do you want to sell?': 'Up to 100 things',
    });
    await press('Continue');
    await fillInForm({ 'What is it about?': ['A shop of our own'] });
    await press('Continue');
    await fillInForm({
      'Your name': 'Juno Hale',
      'Your email address': 'juno@mail.invalid',
      'The number we call': '+447700900123',
    });
    await press('Continue');
    await press('Ask for a call');

    expect(
      await screen.findByRole('heading', { name: 'Thank you, we call.' }),
    ).toBeInstanceOf(HTMLElement);
    expect(received).toMatchObject([
      {
        kind: 'company-site/contact/talk-to-sales',
        answers: {
          company: 'Hale and daughters',
          needs: ['A shop of our own'],
        },
      },
    ]);
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function mountForm() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'orbit' }),
        provideApiClientFake(),
        provideWidget({
          options: {
            needs: ['A shop of our own', 'Something else'],
            thanks: 'Thank you, we call.',
          },
        }),
      ],
    });
    const received: unknown[] = [];
    TestBed.inject(ApiClientFake).onPost(
      'markets/orbit/requests',
      ({ body }) => {
        received.push(body);
        return { id: 'demo:1' };
      },
    );
    TestBed.createComponent(TalkToSalesWidget);
    return received;
  }
});
