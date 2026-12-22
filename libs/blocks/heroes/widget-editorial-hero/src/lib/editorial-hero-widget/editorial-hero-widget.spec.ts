import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HeroesSeed,
  provideHeroesFakes,
} from '@marketplace/blocks/heroes/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { EditorialHeroWidget } from '../editorial-hero-widget/editorial-hero-widget';

describe(EditorialHeroWidget, () => {
  it('leads to the story', async () => {
    mountEditorialHero();

    const [first] = guideMother.list(1);
    const [link] = await screen.findAllByRole('link', {
      name: new RegExp(first.title),
    });
    expect(link).toHaveProperty(
      'pathname',
      '/wheels/discovery/guides/guide/demo:1',
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountEditorialHero({ seed: { guides: [] } });

    const words = await screen.findByText('Nothing to read yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEditorialHero({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nothing to read yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEditorialHero({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['magazine', 'portrait'])(
    'says what matters as “%s”',
    async (design) => {
      mountEditorialHero({ design });

      expect(
        (await screen.findAllByText(guideMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountEditorialHero({
    seed = {
      guides: guideMother.list(4, {
        status: 'published',
        publishedAt: '2026-03-01T09:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HeroesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHeroesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(EditorialHeroWidget);
    return repository;
  }
});
