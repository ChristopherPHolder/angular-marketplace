import { EnvironmentProviders } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { provideErrorReporting } from '@marketplace/core/errors/data-access';
import { provideLayouts } from '@marketplace/core/layout/data-access';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  categoryMother,
  provideCategoryRepositoryFake,
  CategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  listingMother,
  provideListingRepositoryFake,
  ListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { collectionTitle } from '@marketplace/entities/collection/model';
import {
  collectionMother,
  provideCollectionRepositoryFake,
  CollectionRepositoryFake,
} from '@marketplace/entities/collection/testing';
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
  MediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';
import { guideTitle } from '@marketplace/entities/guide/model';
import {
  guideMother,
  provideGuideRepositoryFake,
  GuideRepositoryFake,
} from '@marketplace/entities/guide/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  articleMother,
  provideArticleRepositoryFake,
  ArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { reviewTitle } from '@marketplace/entities/review/model';
import {
  reviewMother,
  provideReviewRepositoryFake,
  ReviewRepositoryFake,
} from '@marketplace/entities/review/testing';
import { questionTitle } from '@marketplace/entities/question/model';
import {
  questionMother,
  provideQuestionRepositoryFake,
  QuestionRepositoryFake,
} from '@marketplace/entities/question/testing';
import { catalogTitle } from '@marketplace/entities/catalog/model';
import {
  catalogMother,
  provideCatalogRepositoryFake,
  CatalogRepositoryFake,
} from '@marketplace/entities/catalog/testing';
import { routes } from './routes';

describe('routes of records/catalog', () => {
  it('list categories and open one of them', async () => {
    const one = categoryMother.build();
    const harness = await openMarket(provideCategoryRepositoryFake());
    TestBed.inject(CategoryRepositoryFake).setCategories([one]);

    await harness.navigateByUrl('/categories');
    expect(
      (await screen.findAllByText(categoryTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/categories/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: categoryTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list listings and open one of them', async () => {
    const one = listingMother.build();
    const harness = await openMarket(provideListingRepositoryFake());
    TestBed.inject(ListingRepositoryFake).setListings([one]);

    await harness.navigateByUrl('/listings');
    expect(
      (await screen.findAllByText(listingTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/listings/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: listingTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list collections and open one of them', async () => {
    const one = collectionMother.build();
    const harness = await openMarket(provideCollectionRepositoryFake());
    TestBed.inject(CollectionRepositoryFake).setCollections([one]);

    await harness.navigateByUrl('/collections');
    expect(
      (await screen.findAllByText(collectionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/collections/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: collectionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list media-assets and open one of them', async () => {
    const one = mediaAssetMother.build();
    const harness = await openMarket(provideMediaAssetRepositoryFake());
    TestBed.inject(MediaAssetRepositoryFake).setMediaAssets([one]);

    await harness.navigateByUrl('/media-assets');
    expect(
      (await screen.findAllByText(mediaAssetTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/media-assets/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: mediaAssetTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list guides and open one of them', async () => {
    const one = guideMother.build();
    const harness = await openMarket(provideGuideRepositoryFake());
    TestBed.inject(GuideRepositoryFake).setGuides([one]);

    await harness.navigateByUrl('/guides');
    expect(
      (await screen.findAllByText(guideTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/guides/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: guideTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list articles and open one of them', async () => {
    const one = articleMother.build();
    const harness = await openMarket(provideArticleRepositoryFake());
    TestBed.inject(ArticleRepositoryFake).setArticles([one]);

    await harness.navigateByUrl('/articles');
    expect(
      (await screen.findAllByText(articleTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/articles/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: articleTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list reviews and open one of them', async () => {
    const one = reviewMother.build();
    const harness = await openMarket(provideReviewRepositoryFake());
    TestBed.inject(ReviewRepositoryFake).setReviews([one]);

    await harness.navigateByUrl('/reviews');
    expect(
      (await screen.findAllByText(reviewTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/reviews/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: reviewTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list questions and open one of them', async () => {
    const one = questionMother.build();
    const harness = await openMarket(provideQuestionRepositoryFake());
    TestBed.inject(QuestionRepositoryFake).setQuestions([one]);

    await harness.navigateByUrl('/questions');
    expect(
      (await screen.findAllByText(questionTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/questions/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: questionTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  it('list catalogs and open one of them', async () => {
    const one = catalogMother.build();
    const harness = await openMarket(provideCatalogRepositoryFake());
    TestBed.inject(CatalogRepositoryFake).setCatalogs([one]);

    await harness.navigateByUrl('/catalogs');
    expect(
      (await screen.findAllByText(catalogTitle(one))).length,
    ).toBeGreaterThan(0);

    await harness.navigateByUrl(`/catalogs/${one.id}`);
    // Some of its views have a heading of their own.
    expect(
      (
        await screen.findAllByRole('heading', {
          level: 1,
          name: catalogTitle(one),
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function openMarket(fake: EnvironmentProviders) {
    TestBed.configureTestingModule({
      providers: [
        fake,
        providePermissionsFake(
          'records.catalog.view',
          'records.catalog.manage',
        ),
        provideErrorReporting(),
        provideLayouts([]),
        provideWidgetRegistryFake(),
        provideRouter(routes),
      ],
    });
    return RouterTestingHarness.create();
  }
});
