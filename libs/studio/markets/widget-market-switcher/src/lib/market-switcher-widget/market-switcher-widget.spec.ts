import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { MarketSwitcherWidget } from './market-switcher-widget';

describe(MarketSwitcherWidget, () => {
  it('stays on the same page of another market', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes(),
        provideWidget({}),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/sneakers/studio/themes?from=start');
    TestBed.createComponent(MarketSwitcherWidget);
    await screen.findByRole('option', { name: 'Hearth' });

    await userEvent.selectOptions(screen.getByRole('combobox'), 'homes');

    await expect.poll(() => router.url).toBe('/homes/studio/themes');
  });
});
