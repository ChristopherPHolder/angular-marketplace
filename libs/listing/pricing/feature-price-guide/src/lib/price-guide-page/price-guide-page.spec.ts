import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  PricingSeed,
  providePricingFakes,
} from '@marketplace/listing/pricing/testing';
import { PriceGuidePage } from '../price-guide-page/price-guide-page';

describe(PriceGuidePage, () => {
  it('shows the newest', async () => {
    openPage({ listings: [listingMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          listingTitle(listingMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ listings: listingMother.list(3, { status: 'draft' }) });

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
    openPage({ listings: [] });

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
      (await screen.findAllByText(listingTitle(listingMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'How we compare' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: PricingSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [providePricingFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PriceGuidePage);
    return fake;
  }
});
