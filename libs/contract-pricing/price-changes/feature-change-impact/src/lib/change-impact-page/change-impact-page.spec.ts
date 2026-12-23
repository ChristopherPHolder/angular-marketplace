import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PriceChangesSeed,
  providePriceChangesFakes,
} from '@marketplace/contract-pricing/price-changes/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { priceListTitle } from '@marketplace/entities/price-list/model';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { ChangeImpactPage } from '../change-impact-page/change-impact-page';

describe(ChangeImpactPage, () => {
  it('shows the newest', async () => {
    openPage({ priceLists: [priceListMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          priceListTitle(priceListMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ priceLists: priceListMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ priceLists: [] });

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
      (await screen.findAllByText(priceListTitle(priceListMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Planned price changes/ })
      ).getAttribute('href'),
    ).toBe('/wheels/contract-pricing/price-changes');
  });

  function openPage(seed: PriceChangesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePriceChangesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(PriceListRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ChangeImpactPage);
    return fake;
  }
});
