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
  DispositionSeed,
  provideDispositionFakes,
} from '@marketplace/returns-center/disposition/testing';
import { RecoveredValuePage } from '../recovered-value-page/recovered-value-page';

describe(RecoveredValuePage, () => {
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
      (
        await screen.findByRole('link', { name: /Disposition lots/ })
      ).getAttribute('href'),
    ).toBe('/wheels/returns-center/disposition');
  });

  function openPage(seed: DispositionSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDispositionFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(StockItemRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(RecoveredValuePage);
    return fake;
  }
});
