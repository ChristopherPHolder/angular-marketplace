import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideRouteId } from '@marketplace/content/articles/testing';
import {
  contentPage,
  providePageBuilderFakes,
} from '@marketplace/content/page-builder/testing';
import { PagePreviewPage } from './page-preview-page';

describe(PagePreviewPage, () => {
  it('shows the draft at the size of each screen', async () => {
    openPage();

    const frame = await screen.findByTitle('About us');
    expect(new URL((frame as HTMLIFrameElement).src)).toMatchObject({
      pathname: '/wheels/content/pages/page/about-us',
      search: '?draft=demo%3A1',
    });
    expect(frame.style.inlineSize).toBe('390px');

    await userEvent.click(screen.getByRole('radio', { name: 'Computer' }));

    await expect.poll(() => frame.style.inlineSize).toBe('1440px');
  });

  it('leads to the page itself once everybody sees it', async () => {
    openPage('published');

    const link = await screen.findByRole('link', {
      name: 'As everybody sees it',
    });
    expect(link.getAttribute('href')).toBe(
      '/wheels/content/pages/page/about-us',
    );
  });

  function openPage(status: 'draft' | 'published' = 'draft') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        providePageBuilderFakes({ articles: [contentPage({ status })] }),
        provideRouteId('demo:1'),
      ],
    });
    TestBed.createComponent(PagePreviewPage);
  }
});
