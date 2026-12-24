import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuidesSeed,
  provideGuidesFakes,
} from '@marketplace/discovery/guides/testing';
import {
  GuideRepositoryFake,
  guideMother,
} from '@marketplace/entities/guide/testing';
import { RelatedGuidesWidget } from '../related-guides-widget/related-guides-widget';

describe(RelatedGuidesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRelatedGuides({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(guideMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRelatedGuides({ label: 'In a tab' });

    await screen.findAllByText(guideMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Worth reading' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRelatedGuides({ seed: { guides: [] } });

    const words = await screen.findByText('There is nothing else to read yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRelatedGuides({ seed: { guides: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('There is nothing else to read yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRelatedGuides({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('shows only what somebody looks for', async () => {
    const guides = ['Engines', 'Sails'].map((title, n) =>
      guideMother.build({ id: `demo:${n}`, title, status: 'published' }),
    );
    mountRelatedGuides({ seed: { guides }, options: { found: true } });
    await screen.findAllByText('Engines');

    await TestBed.inject(Router).navigateByUrl('/?q=sail');

    await expect.poll(() => screen.queryByText('Engines')).toBeNull();
    expect(screen.getAllByText('Sails').length).toBeGreaterThan(0);
  });

  it('says that nothing was found instead of disappearing', async () => {
    mountRelatedGuides({ options: { found: true } });

    await TestBed.inject(Router).navigateByUrl('/?q=nothing+like+it');

    const words = await screen.findByText('Nothing found');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it.each(['rows', 'carousel', 'magazine', 'panel'])(
    'says what matters as “%s”',
    async (design) => {
      mountRelatedGuides({ design });

      expect(
        (await screen.findAllByText(guideMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountRelatedGuides({
    seed = { guides: guideMother.list(4, { status: 'published', views: 40 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GuidesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GuideRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RelatedGuidesWidget);
    return repository;
  }
});
