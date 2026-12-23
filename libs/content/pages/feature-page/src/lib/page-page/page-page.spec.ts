import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { Article } from '@marketplace/entities/article/model';
import {
  contentPage,
  providePageBuilderFakes,
} from '@marketplace/content/page-builder/testing';
import { PagePage } from './page-page';

describe(PagePage, () => {
  it('shows what is online, and nothing of what somebody works on', async () => {
    const page = contentPage({
      status: 'published',
      searchTitle: 'Who we are',
    });
    await open('/page/about-us', {
      ...page,
      changes: { ...page, title: 'About the two of us' },
    });

    expect(
      await screen.findByRole('heading', { name: 'About us', level: 1 }),
    ).toBeTruthy();
    expect(screen.queryByText(/^Only you/)).toBeNull();
    expect(TestBed.inject(Title).getTitle()).toBe('Who we are · Wheels');
  });

  it('isn’t there while it is a draft', async () => {
    await open('/page/about-us', contentPage());

    expect(
      await screen.findByRole('heading', { name: 'This isn’t here any more' }),
    ).toBeTruthy();
  });

  it('shows a draft to whoever works on it, and leads back to it', async () => {
    await open('/page/about-us?draft=demo:1', contentPage());

    expect(
      await screen.findByRole('heading', { name: 'About us', level: 1 }),
    ).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Edit' }).getAttribute('href'),
    ).toContain('/page-builder/page-builder/demo');
  });

  async function open(url: string, page: Article) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'page/:slug', component: PagePage }]),
        providePageBuilderFakes({ articles: [page] }),
      ],
    });
    await RouterTestingHarness.create(url);
  }
});
