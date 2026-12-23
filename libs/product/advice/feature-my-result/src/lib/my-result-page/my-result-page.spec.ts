import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  AdviceSeed,
  provideAdviceFakes,
} from '@marketplace/product/advice/testing';
import { MyResultPage } from '../my-result-page/my-result-page';

describe(MyResultPage, () => {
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

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Find what suits me/ })
      ).getAttribute('href'),
    ).toBe('/wheels/product/advice');
  });

  function openPage(seed: AdviceSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAdviceFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ListingRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(MyResultPage);
    return fake;
  }
});
