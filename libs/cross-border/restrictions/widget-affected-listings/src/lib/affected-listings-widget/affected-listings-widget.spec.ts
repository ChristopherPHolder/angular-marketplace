import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RestrictionsSeed,
  provideRestrictionsFakes,
} from '@marketplace/cross-border/restrictions/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { AffectedListingsWidget } from '../affected-listings-widget/affected-listings-widget';

const categoriesInTest = [
  categoryMother.build({ id: 'demo:1', name: 'Batteries', listings: 310 }),
  categoryMother.build({ id: 'demo:2', name: 'Plants', listings: 120 }),
  categoryMother.build({ id: 'demo:3', name: 'Cosmetics', listings: 75 }),
];

describe(AffectedListingsWidget, () => {
  it('starts with the largest', async () => {
    mountAffectedListings();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Batteries');
  });

  it('disappears when there is nothing to show', async () => {
    mountAffectedListings({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is affected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAffectedListings({ seed: { categories: [] } });

    const words = await screen.findByText('Nothing is affected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAffectedListings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAffectedListings({
    seed = { categories: categoriesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RestrictionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRestrictionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AffectedListingsWidget);
    return repository;
  }
});
