import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Store, storeTitle } from '@marketplace/entities/store/model';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  StoreFulfilmentSeed,
  provideStoreFulfilmentFakes,
} from '@marketplace/fulfilment/store-fulfilment/testing';
import { StorePerformancePage } from '../store-performance-page/store-performance-page';

describe(StorePerformancePage, () => {
  it('shows the newest', async () => {
    openPage({ stores: [storeMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          storeTitle(storeMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ stores: [] });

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
      (await screen.findAllByText(storeTitle(storeMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Store orders/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/fulfilment/store-fulfilment');
  });

  function openPage(seed: StoreFulfilmentSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideStoreFulfilmentFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(StoreRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(StorePerformancePage);
    return fake;
  }
});
