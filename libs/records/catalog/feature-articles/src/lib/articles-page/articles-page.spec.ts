import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  articleMother,
  provideArticleRepositoryFake,
  ArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { ArticlesPage } from './articles-page';

describe(ArticlesPage, () => {
  it('shows what there is', async () => {
    const one = articleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideArticleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ArticleRepositoryFake).setArticles([one]);
    TestBed.createComponent(ArticlesPage);

    expect(
      (await screen.findAllByText(articleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
