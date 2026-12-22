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
import { EventHeroWidget } from '../event-hero-widget/event-hero-widget';

describe(EventHeroWidget, () => {
  it('leaves out what is over', async () => {
    const [first, second] = guideMother.list(2, {
      status: 'published',
      kind: 'event',
    });
    mountEventHero({
      seed: {
        guides: [
          { ...first, startsAt: '2020-01-01T10:00:00Z' },
          { ...second, startsAt: '2099-01-01T10:00:00Z' },
        ],
      },
    });

    expect(await screen.findByText(second.title)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText(first.title)).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountEventHero({ seed: { guides: [] } });

    const words = await screen.findByText('Nothing planned right now');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountEventHero({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nothing planned right now');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountEventHero({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountEventHero();

    expect(
      (await screen.findAllByText(guideMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountEventHero({
    seed = {
      guides: guideMother.list(4, {
        status: 'published',
        kind: 'event',
        startsAt: '2099-05-20T19:30:00Z',
        place: 'Eastmere Hall',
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
    TestBed.createComponent(EventHeroWidget);
    return repository;
  }
});
