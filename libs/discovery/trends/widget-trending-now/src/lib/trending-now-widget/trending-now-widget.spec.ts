import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TrendsSeed,
  provideTrendsFakes,
} from '@marketplace/discovery/trends/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { TrendingNowOptions } from '../trending-now-options';
import { TrendingNowSettings } from '../trending-now-settings/trending-now-settings';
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

    await screen.findAllByText(categoryMother.list(1)[0].name);
    expect(screen.queryByText(categoryMother.list(3)[2].name)).toBeNull();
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<TrendingNowOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<TrendingNowOptions>) => void>();
    TestBed.createComponent(TrendingNowSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
