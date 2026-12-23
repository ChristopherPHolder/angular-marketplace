import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePermitsFakes } from '@marketplace/seller-success/permits/testing';
import { ApplyToSellACategoryPage } from '../apply-to-sell-a-category-page/apply-to-sell-a-category-page';

describe(ApplyToSellACategoryPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Category: 'Harbour',
      'Business licence link': 'https://harbour.example/file',
      'Where do you source it?': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Apply' }));

    expect(
      await screen.findByText('Your application is in review.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'seller-success/permits/apply-to-sell-a-category' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Apply' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      Category: 'Harbour',
      'Business licence link': 'https://harbour.example/file',
      'Where do you source it?': 'Close to the water, if possible',
    });
    await userEvent.click(await screen.findByRole('button', { name: 'Apply' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        providePermitsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApplyToSellACategoryPage);
    return api;
  }
});
