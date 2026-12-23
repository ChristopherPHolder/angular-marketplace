import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TrendsSeed,
  provideTrendsFakes,
} from '@marketplace/discovery/trends/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { TrendingNowWidget } from '../trending-now-widget/trending-now-widget';

describe(TrendingNowWidget, () => {
  it('leaves out categories with nothing in them', async () => {
    mountTrendingNow({
      seed: {
        categories: [
          categoryMother.build({
            id: 'demo:1',
            name: 'Bikes',
            status: 'visible',
            listings: 3,
          }),
          categoryMother.build({
            id: 'demo:2',
            name: 'Boats',
            status: 'visible',
            listings: 0,
          }),
        ],
      },
    });

    await screen.findByText('Bikes');
    expect(screen.queryByText('Boats')).toBeNull();
  });

  it('shows no more than the market wants', async () => {
    mountTrendingNow({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(categoryMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTrendingNow({ label: 'In a tab' });

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Popular right now' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTrendingNow({ seed: { categories: [] } });

    const words = await screen.findByText('It is quiet at the moment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTrendingNow({
      seed: { categories: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('It is quiet at the moment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTrendingNow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'carousel'])('says what matters as “%s”', async (design) => {
    mountTrendingNow({ design });

    expect(
      (await screen.findAllByText(categoryMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountTrendingNow({
    seed = {
      categories: categoryMother.list(4, { status: 'visible', listings: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TrendsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTrendsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TrendingNowWidget);
    return repository;
  }
});
