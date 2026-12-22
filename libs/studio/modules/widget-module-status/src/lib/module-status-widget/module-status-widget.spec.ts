import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ModulesStore } from '@marketplace/studio/modules/data-access';
import { ModuleStatusWidget } from './module-status-widget';

describe(ModuleStatusWidget, () => {
  it('lists what the next version changes', async () => {
    const store = await placeWidget({});
    await screen.findByText('0 modules change');

    store.switch('purchase/bag', false);

    await screen.findByText('2 modules change');
    expect(screen.getByRole('link', { name: 'Checkout' })).toBeTruthy();
  });

  it('can list what is off', async () => {
    const store = await placeWidget({ options: { shows: 'what is off' } });

    store.switch('purchase/checkout', false);

    await screen.findByText('1 modules are off');
  });

  async function placeWidget(placed: object) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes(),
        provideRouter([]),
        provideWidget(placed),
      ],
    });
    TestBed.createComponent(ModuleStatusWidget);
    const store = TestBed.inject(ModulesStore);
    await expect.poll(() => store.modules()).toBeDefined();
    return store;
  }
});
