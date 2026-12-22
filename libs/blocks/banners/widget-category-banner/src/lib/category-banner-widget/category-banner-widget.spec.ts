import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  BannersSeed,
  provideBannersFakes,
} from '@marketplace/blocks/banners/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { CategoryBannerOptions } from '../category-banner-options';
import { CategoryBannerSettings } from '../category-banner-settings/category-banner-settings';
import { CategoryBannerWidget } from '../category-banner-widget/category-banner-widget';

const garden = categoryMother.build({
  id: 'demo:1',
  status: 'visible',
  name: 'Garden',
  featured: true,
  parentId: undefined,
});
const chairs = categoryMother.build({
  id: 'demo:2',
  status: 'visible',
  name: 'Chairs',
  featured: false,
  parentId: 'demo:1',
});
const bench = listingMother.build({
  status: 'live',
  title: 'Oak bench',
  categoryId: 'demo:1',
});

describe(CategoryBannerWidget, () => {
  it.each(['with-chips', 'with-image-map'])(
    'leads to what is inside as “%s”',
    async (design) => {
      mountCategoryBanner({ design });

      expect(
        await screen.findByRole('link', { name: 'Chairs' }),
      ).toHaveProperty(
        'pathname',
        '/wheels/discovery/categories/category/demo:2',
      );
    },
  );

  it('shows what people save most of it', async () => {
    mountCategoryBanner({ design: 'with-top-sellers' });

    expect(
      await screen.findByRole('link', { name: /Oak bench/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('disappears when there is nothing to show', async () => {
    mountCategoryBanner({ seed: { categories: [] } });

    const words = await screen.findByText('There is no such category yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCategoryBanner({
      seed: { categories: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('There is no such category yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCategoryBanner({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['with-chips', 'with-image-map', 'with-top-sellers'])(
    'says what matters as “%s”',
    async (design) => {
      mountCategoryBanner({ design });

      expect((await screen.findAllByText('Garden')).length).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({
      'Name of the category, or empty for a featured one':
        'Something of our own',
    });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ category: 'Something of our own' });
  });

  function mountCategoryBanner({
    seed = { categories: [garden, chairs], listings: [bench] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BannersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBannersFakes(seed),
        provideRouter([]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CategoryBannerWidget);
    return repository;
  }

  function mountSettings(options: Partial<CategoryBannerOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<CategoryBannerOptions>) => void>();
    TestBed.createComponent(CategoryBannerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
