import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBiddersFakes } from '@marketplace/saleroom/bidders/testing';
import { RegisterToBidPage } from '../register-to-bid-page/register-to-bid-page';

describe(RegisterToBidPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      Phone: '+43 660 1234567',
      'How you bid': 'In the room',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limit' });
    await fillInForm({ 'I accept the terms of the sale': true });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register' }),
    );

    expect(
      await screen.findByText('We check it, and send your paddle number.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'saleroom/bidders/register-to-bid' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      Phone: '+43 660 1234567',
      'How you bid': 'In the room',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limit' });
    await fillInForm({ 'I accept the terms of the sale': true });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change You' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change You' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'You' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'You' });
    await fillInForm({
      'Full name': 'Harbour',
      Phone: '+43 660 1234567',
      'How you bid': 'In the room',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Limit' });
    await fillInForm({ 'I accept the terms of the sale': true });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register' }),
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
        provideBiddersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RegisterToBidPage);
    return api;
  }
});
