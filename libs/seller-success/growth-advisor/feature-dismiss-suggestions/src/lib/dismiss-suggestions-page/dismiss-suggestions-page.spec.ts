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
import { provideGrowthAdvisorFakes } from '@marketplace/seller-success/growth-advisor/testing';
import { DismissSuggestionsPage } from '../dismiss-suggestions-page/dismiss-suggestions-page';

describe(DismissSuggestionsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Kind of suggestion': 'Price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Dismiss' }),
    );

    expect(
      await screen.findByText('We will not suggest these again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'seller-success/growth-advisor/dismiss-suggestions',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Dismiss' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Kind of suggestion': 'Price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Dismiss' }),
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
        provideGrowthAdvisorFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(DismissSuggestionsPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
