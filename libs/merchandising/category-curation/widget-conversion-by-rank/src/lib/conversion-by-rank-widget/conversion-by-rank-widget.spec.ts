import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  CategoryCurationSeed,
  provideCategoryCurationFakes,
} from '@marketplace/merchandising/category-curation/testing';
import { ConversionByRankWidget } from '../conversion-by-rank-widget/conversion-by-rank-widget';

const categoriesInTest = [
  categoryMother.build({ id: 'demo:1', name: 'Furniture', listings: 120 }),
  categoryMother.build({ id: 'demo:2', name: 'Lighting', listings: 74 }),
  categoryMother.build({ id: 'demo:3', name: 'Garden', listings: 38 }),
];

describe(ConversionByRankWidget, () => {
  it('says which was the highest', async () => {
    mountConversionByRank();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Furniture');
  });

  it('has every number in its table', async () => {
    mountConversionByRank();
    const table = within(
      await screen.findByRole('table', { name: 'Listings' }),
    );

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountConversionByRank({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no categories yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountConversionByRank({ seed: { categories: [] } });

    const words = await screen.findByText('There are no categories yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountConversionByRank({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountConversionByRank({
    seed = { categories: categoriesInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CategoryCurationSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCategoryCurationFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ConversionByRankWidget);
    return repository;
  }
});
