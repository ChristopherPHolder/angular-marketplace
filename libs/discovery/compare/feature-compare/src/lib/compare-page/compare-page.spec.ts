import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { CompareStore } from '@marketplace/discovery/compare/data-access';
import { provideCompareFakes } from '@marketplace/discovery/compare/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { ComparePage } from '../compare-page/compare-page';

describe(ComparePage, () => {
  it('explains itself while there is nothing to compare', async () => {
    openPage();

    expect(await screen.findByText('Nothing to compare yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('puts two side by side, line by line', async () => {
    const store = openPage();

    store.add('demo:1');
    store.add('demo:2');

    expect(
      (await screen.findByRole('row', { name: /^Fuel type/ })).textContent,
    ).toMatch(/petrol.*electric/);
  });

  it('can hide what is the same', async () => {
    const store = openPage();
    store.add('demo:1');
    store.add('demo:2');
    await screen.findByRole('row', { name: /^Doors/ });

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only what differs' }),
    );

    await expect
      .poll(() => screen.queryByRole('row', { name: /^Doors/ }))
      .toBeNull();
    expect(screen.getByRole('row', { name: /^Fuel type/ })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('lets go of one', async () => {
    const store = openPage();
    store.add('demo:1');
    store.add('demo:2');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Stop comparing Red one' }),
    );

    expect(await screen.findByText('1 side by side')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage() {
    const listings = [
      listingMother.build({
        id: 'demo:1',
        title: 'Red one',
        attributes: { doors: 5, fuelType: 'petrol' },
      }),
      listingMother.build({
        id: 'demo:2',
        title: 'Blue one',
        attributes: { doors: 5, fuelType: 'electric' },
      }),
    ];
    TestBed.configureTestingModule({
      providers: [
        provideCompareFakes({ listings }),
        provideBrowserStorageFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(ComparePage);
    return TestBed.inject(CompareStore);
  }
});
