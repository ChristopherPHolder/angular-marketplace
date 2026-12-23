import { TestBed } from '@angular/core/testing';
import {
  article,
  provideArticleFakes,
} from '@marketplace/content/articles/testing';
import { ArticleWriting } from './article-writing';

describe(ArticleWriting, () => {
  it('knows whether something would get lost', async () => {
    const writing = open();
    expect(writing.isChanged()).toBe(false);

    writing.write({ title: 'Winter wheels' });
    expect(writing.isChanged()).toBe(true);
    writing.write({ title: 'Winter tyres' });
    expect(writing.isChanged()).toBe(false);

    writing.describe({ keyword: 'tyres' });
    await writing.save();

    expect(writing.article()).toMatchObject({ keyword: 'tyres' });
    expect(writing.isChanged()).toBe(false);
  });

  it('doesn’t count an empty answer as a change', () => {
    const writing = open();

    writing.describe({ keyword: '', customerName: '' });

    expect(writing.isChanged()).toBe(false);
  });

  it('keeps what somebody writes while it saves', async () => {
    const writing = open();
    writing.write({ title: 'Winter wheels' });

    const saving = writing.save();
    writing.write({ summary: 'Before the first snow.' });
    await saving;

    expect(writing.article().title).toBe('Winter wheels');
    expect(writing.words().summary).toBe('Before the first snow.');
    expect(writing.isChanged()).toBe(true);
  });

  it('starts over with another article', () => {
    const writing = open();
    writing.write({ title: 'Winter wheels' });

    writing.open(article({ id: 'demo:2', title: 'Summer tyres' }));

    expect(writing.words().title).toBe('Summer tyres');
    expect(writing.isChanged()).toBe(false);
  });

  it('says what keeps it from going online', () => {
    const writing = open();
    writing.write({ title: '', body: [] });

    expect(writing.blocking().length).toBeGreaterThan(0);
  });

  function open(): ArticleWriting {
    TestBed.configureTestingModule({
      providers: [
        provideArticleFakes({ articles: [article()] }),
        ArticleWriting,
      ],
    });
    const writing = TestBed.inject(ArticleWriting);
    writing.open(article());
    return writing;
  }
});
