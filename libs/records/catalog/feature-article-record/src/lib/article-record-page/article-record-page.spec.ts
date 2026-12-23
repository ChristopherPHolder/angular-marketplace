import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { articleTitle } from '@marketplace/entities/article/model';
import {
  articleMother,
  provideArticleRepositoryFake,
  ArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { ArticleRecordPage } from './article-record-page';

describe(ArticleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = articleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideArticleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ArticleRepositoryFake).setArticles([one]);
    TestBed.createComponent(ArticleRecordPage);

    expect(
      (await screen.findAllByText(articleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
