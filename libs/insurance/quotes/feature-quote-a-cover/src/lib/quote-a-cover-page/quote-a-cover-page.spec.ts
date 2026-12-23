import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideQuotesFakes } from '@marketplace/insurance/quotes/testing';
import { QuoteACoverPage } from '../quote-a-cover-page/quote-a-cover-page';

describe(QuoteACoverPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Object' });
    await fillInForm({ 'What is to be covered': 'Vehicle', 'Its value': 50 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Holder' });
    await fillInForm({ Name: 'Harbour', 'E-mail': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for the price' }),
    );

    expect(
      await screen.findByText('Here is your price. It holds for two weeks.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/quotes/quote-a-cover' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Object' });
    await fillInForm({ 'What is to be covered': 'Vehicle', 'Its value': 50 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Holder' });
    await fillInForm({ Name: 'Harbour', 'E-mail': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Object' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Object' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Object' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Object' });
    await fillInForm({ 'What is to be covered': 'Vehicle', 'Its value': 50 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Holder' });
    await fillInForm({ Name: 'Harbour', 'E-mail': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for the price' }),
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
        provideQuotesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(QuoteACoverPage);
    return api;
  }
});
