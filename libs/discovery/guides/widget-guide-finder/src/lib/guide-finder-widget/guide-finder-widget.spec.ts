import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideGuidesFakes } from '@marketplace/discovery/guides/testing';
import { guideMother } from '@marketplace/entities/guide/testing';
import { GuideFinderWidget } from './guide-finder-widget';

describe(GuideFinderWidget, () => {
  it('leads to the guides with some words in them', async () => {
    mountGuideFinder();

    await userEvent.type(
      await screen.findByRole('searchbox', { name: 'Search in guides' }),
      'engine{Enter}',
    );

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/discovery/guides?q=engine');
  });

  it('counts what there is about each topic', async () => {
    mountGuideFinder();

    const link = await screen.findByRole('link', { name: 'Buying' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/discovery/guides?topic=Buying');
    expect(
      screen.getAllByRole('listitem').map((one) => one.textContent.trim()),
    ).toEqual([
      expect.stringMatching(/^Buying\s*2$/),
      expect.stringMatching(/^Selling\s*1$/),
    ]);
  });

  it('counts a guide for everything it is about', async () => {
    mountGuideFinder({}, ['Safety']);

    await screen.findByRole('link', { name: 'Safety' });
    expect(
      screen.getAllByRole('listitem').map((one) => one.textContent.trim()),
    ).toContainEqual(expect.stringMatching(/^Safety\s*3$/));
  });

  it('takes a topic away again', async () => {
    mountGuideFinder();
    const link = await screen.findByRole('link', { name: 'Selling' });

    await userEvent.click(link);
    await expect.poll(() => link.getAttribute('aria-current')).toBe('true');
    await userEvent.click(link);

    await expect.poll(() => link.getAttribute('aria-current')).toBeNull();
  });

  it('has no search where a market wants none', async () => {
    mountGuideFinder({ options: { search: false } });

    await screen.findByRole('link', { name: 'Buying' });
    expect(screen.queryByRole('searchbox')).toBeNull();
  });

  function mountGuideFinder(
    placed: Partial<PlacedWidget> = {},
    moreTopics: readonly string[] = [],
  ) {
    const guides = ['Buying', 'Selling', 'Buying'].map((topic, n) =>
      guideMother.build({
        id: `demo:${n}`,
        topic,
        moreTopics,
        status: 'published',
      }),
    );
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidesFakes({ guides }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(GuideFinderWidget);
  }
});
