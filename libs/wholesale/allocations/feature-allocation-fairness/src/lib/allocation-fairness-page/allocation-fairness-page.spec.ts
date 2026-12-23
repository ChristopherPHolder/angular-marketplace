import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { stockItemTitle } from '@marketplace/entities/stock-item/model';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  AllocationsSeed,
  provideAllocationsFakes,
} from '@marketplace/wholesale/allocations/testing';
import { AllocationFairnessPage } from '../allocation-fairness-page/allocation-fairness-page';

describe(AllocationFairnessPage, () => {
  it('shows the newest', async () => {
    openPage({ stockItems: [stockItemMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          stockItemTitle(stockItemMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ stockItems: stockItemMother.list(3, { status: 'available' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Available')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ stockItems: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(stockItemTitle(stockItemMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Allocations/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/wholesale/allocations');
  });

  function openPage(seed: AllocationsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAllocationsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(StockItemRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AllocationFairnessPage);
    return fake;
  }
});
