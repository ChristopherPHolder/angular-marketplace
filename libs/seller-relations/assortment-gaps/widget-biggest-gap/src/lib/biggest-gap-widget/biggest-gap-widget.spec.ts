import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  AssortmentGapsSeed,
  provideAssortmentGapsFakes,
} from '@marketplace/seller-relations/assortment-gaps/testing';
import { BiggestGapWidget } from '../biggest-gap-widget/biggest-gap-widget';

describe(BiggestGapWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBiggestGap({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(categoryMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountBiggestGap({ label: 'In a tab' });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Biggest gaps' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBiggestGap({
      seed: { categories: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No gaps found');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBiggestGap({ seed: { categories: [] } });

    const words = await screen.findByText('No gaps found');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBiggestGap({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBiggestGap();

    expect(
      (await screen.findAllByText(categoryMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountBiggestGap({
    seed = { categories: categoryMother.list(4, { listings: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssortmentGapsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssortmentGapsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BiggestGapWidget);
    return repository;
  }
});
