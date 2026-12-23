import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  AttributeMappingSeed,
  provideAttributeMappingFakes,
} from '@marketplace/catalog-ops/attribute-mapping/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { NewSourceValuesWidget } from '../new-source-values-widget/new-source-values-widget';

describe(NewSourceValuesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNewSourceValues({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(categoryMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountNewSourceValues({ label: 'In a tab' });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Categories to map' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNewSourceValues({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every value is mapped');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNewSourceValues({ seed: { categories: [] } });

    const words = await screen.findByText('Every value is mapped');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNewSourceValues({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNewSourceValues();

    expect(
      (await screen.findAllByText(categoryMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNewSourceValues({
    seed = {
      categories: categoryMother.list(4, { status: 'hidden', listings: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AttributeMappingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAttributeMappingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NewSourceValuesWidget);
    return repository;
  }
});
