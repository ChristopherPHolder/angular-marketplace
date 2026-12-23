import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellingRules } from '@marketplace/core/configuration/util';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { WaysToSellPage } from './ways-to-sell-page';

describe(WaysToSellPage, () => {
  it('closes a way, and leaves the others open', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Auction' }),
    );

    const { ways } = (await saved()) ?? {};
    expect(Object.keys(ways ?? {})).toEqual([
      'fixed-price',
      'offers',
      'rental',
      'booking',
      'contact',
    ]);
  });

  it('says for how long, for what and how low', async () => {
    openPage({ ways: { auction: {} } });

    await userEvent.type(await screen.findByLabelText('How long it runs'), '7');
    await userEvent.type(await screen.findByLabelText('The first bid'), '60');
    await userEvent.click(
      await screen.findByRole('switch', { name: 'Every kind of listing' }),
    );

    expect((await saved())?.ways).toEqual({
      auction: { days: 7, least: 60, kinds: ['sneaker'] },
    });
  });

  it('keeps the last way open', async () => {
    openPage({ ways: { offers: {} } });

    const offers = await screen.findByRole<HTMLInputElement>('switch', {
      name: 'Offers welcome',
    });

    expect(offers.disabled).toBe(true);
    await screen.findByText('The only way left, so it stays on.');
  });

  const saved = async () => {
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the draft' }),
    );
    const backend = TestBed.inject(StudioBackendFake);
    await expect.poll(() => backend.saved.selling).toBeTruthy();
    return backend.saved.selling;
  };

  function openPage(selling?: SellingRules) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({ configuration: { selling } }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(WaysToSellPage);
  }
});
