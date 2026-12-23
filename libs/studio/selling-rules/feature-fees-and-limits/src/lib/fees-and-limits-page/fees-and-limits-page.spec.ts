import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellingRules } from '@marketplace/core/configuration/util';
import {
  StudioBackendFake,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';
import { FeesAndLimitsPage } from './fees-and-limits-page';

describe(FeesAndLimitsPage, () => {
  it('adds a fee before the others and changes it', async () => {
    openPage({ fees: [{ name: 'Usual', percent: 8 }] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a fee' }),
    );
    const drawer = within(await screen.findByRole('dialog'));
    const name = await drawer.findByLabelText('What it is called');
    await userEvent.clear(name);
    await userEvent.type(name, 'Expensive{Tab}');
    await userEvent.type(drawer.getByLabelText('Only for sales from'), '500');
    await userEvent.click(drawer.getByRole('button', { name: 'Done' }));

    expect((await saved())?.fees).toEqual([
      { name: 'Expensive', percent: 5, from: 500 },
      { name: 'Usual', percent: 8 },
    ]);
  });

  it('finds a fee no sale ever gets to', async () => {
    openPage({
      fees: [
        { name: 'Usual', percent: 8 },
        { name: 'Shoes', percent: 5, kinds: ['sneaker'] },
      ],
    });

    await screen.findByText('Never used: one above takes all of these');
  });

  it('gives up the last fee, and then selling is free', async () => {
    openPage({
      fees: [{ name: 'Usual', percent: 8 }],
      limits: { lowestPrice: 1 },
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Usual' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove this fee' }),
    );

    await screen.findByText('Selling is free');
    expect(await saved()).toEqual({ limits: { lowestPrice: 1 } });
  });

  it('warns when nothing could be sold', async () => {
    openPage({ limits: { highestPrice: 10 } });

    await userEvent.type(await screen.findByLabelText('Lowest price'), '20');

    await screen.findByText(/nothing could be sold/);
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
    TestBed.createComponent(FeesAndLimitsPage);
  }
});
