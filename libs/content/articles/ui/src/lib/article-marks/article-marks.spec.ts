import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Article } from '@marketplace/entities/article/model';
import { article } from '@marketplace/content/articles/testing';
import { ArticleMarks } from './article-marks';

describe(ArticleMarks, () => {
  it('says that people read an older text', async () => {
    const online = article({ status: 'published' });
    show({ ...online, changes: { ...online, title: 'Winter wheels' } });

    expect(await screen.findByText('Online')).toBeTruthy();
    expect(screen.getByText('Changes waiting')).toBeTruthy();
  });

  it('says that somebody has to look at it', async () => {
    show(article({ stage: 'review' }));

    expect(await screen.findByText('Draft')).toBeTruthy();
    expect(screen.getByText('Waiting for approval')).toBeTruthy();
    expect(screen.queryByText('Changes waiting')).toBeNull();
  });

  function show(shown: Article) {
    TestBed.createComponent(ArticleMarks, {
      bindings: [inputBinding('article', () => shown)],
    });
  }
});
