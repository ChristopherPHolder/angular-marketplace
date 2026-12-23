import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { storagePlaceTitle } from '@marketplace/entities/storage-place/model';
import {
  StoragePlaceRepositoryFake,
  storagePlaceMother,
} from '@marketplace/entities/storage-place/testing';
import { Storage } from '@marketplace/toolkit/storage';
import {
  PlacesSeed,
  providePlacesFakes,
} from '@marketplace/warehouse/places/testing';
import { WarehousePlanPage } from '../warehouse-plan-page/warehouse-plan-page';

describe(WarehousePlanPage, () => {
  it('shows the newest', async () => {
    openPage({ storagePlaces: [storagePlaceMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          storagePlaceTitle(storagePlaceMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ storagePlaces: storagePlaceMother.list(3, { status: 'open' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('In use')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ storagePlaces: [] });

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
      (
        await screen.findAllByText(
          storagePlaceTitle(storagePlaceMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Storage places/ })
      ).getAttribute('href'),
    ).toBe('/wheels/warehouse/places');
  });

  function openPage(seed: PlacesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [providePlacesFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(StoragePlaceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(WarehousePlanPage);
    return fake;
  }
});
