import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideGuidesFakes } from '@marketplace/discovery/guides/testing';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { GuideArticleWidget } from './guide-article-widget';

const guide = guideMother.build({
  id: 'demo:1',
  title: 'The longest pier',
  summary: 'It is very long.',
  topic: 'Harbours',
  authorName: 'Ada Field',
  status: 'published',
  sections: [{ heading: 'How it was built', text: 'Slowly.' }],
  body: undefined,
});

describe(GuideArticleWidget, () => {
  it('says all of it, and who wrote it', async () => {
    mountGuideArticle();

    expect(
      await screen.findByRole('heading', {
        name: 'The longest pier',
        level: 1,
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Slowly.')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('It is very long.')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Ada Field')).toBeInstanceOf(HTMLElement);
  });

  it('starts with the text itself where a market wants that', async () => {
    mountGuideArticle({ options: { summary: false } });

    await screen.findByText('Slowly.');
    expect(screen.queryByText('It is very long.')).toBeNull();
  });

  it('leads back to everything about its topic', async () => {
    mountGuideArticle();

    const [link] = await screen.findAllByRole('link', { name: 'Harbours' });
    expect(link.getAttribute('href')).toBe(
      '/wheels/discovery/guides?topic=Harbours',
    );
  });

  it('tells others about it where a market wants that', async () => {
    mountGuideArticle({ options: { share: ['facebook'] } });

    const [link] = await screen.findAllByRole('link', {
      name: 'Share on Facebook',
    });
    expect(link.getAttribute('href')).toContain('facebook.com/sharer');
    expect(screen.queryByRole('link', { name: 'Share on X' })).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountGuideArticle({ context: {} });

    expect(await screen.findByText('Open a guide to see this')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountGuideArticle({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await screen.findByRole('heading', { name: 'The longest pier' });
  });

  function mountGuideArticle({
    refusal,
    ...placed
  }: Partial<PlacedWidget> & { readonly refusal?: number } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { guideId: 'demo:1' }, ...placed }),
        provideGuidesFakes({ guides: [guide] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(GuideArticleWidget);
    return repository;
  }
});
