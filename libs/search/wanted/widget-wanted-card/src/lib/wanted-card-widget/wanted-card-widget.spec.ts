import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  WantedSeed,
  provideWantedFakes,
} from '@marketplace/search/wanted/testing';
import { WantedCardWidget } from '../wanted-card-widget/wanted-card-widget';

describe(WantedCardWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountWantedCard();
    await screen.findByLabelText(/^What are you looking for\?/);

    await fillInForm({ 'What are you looking for?': 'Something of our own' });
    await userEvent.click(screen.getByRole('button', { name: 'Post it' }));

    expect(
      await screen.findByText('It is up. Sellers can answer from now on'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountWantedCard();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Post it' }),
    );

    expect(
      await screen.findByLabelText(/^What are you looking for\?/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByText('It is up. Sellers can answer from now on'),
    ).toBeNull();
  });

  function mountWantedCard({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: WantedSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideWantedFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(WantedCardWidget);
  }
});
