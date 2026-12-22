import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GuidedSearchSeed,
  provideGuidedSearchFakes,
} from '@marketplace/search/guided-search/testing';
import { FinderTeaserWidget } from '../finder-teaser-widget/finder-teaser-widget';

describe(FinderTeaserWidget, () => {
  it('ends with advice', async () => {
    mountFinderTeaser();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Just me' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Now and then' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'The price' }),
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'Start with used things',
    );
  });

  it('advises something else to who answers otherwise', async () => {
    mountFinderTeaser();

    await userEvent.click(
      await screen.findByRole('button', { name: 'A whole household' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Every day' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'That it is special' }),
    );

    expect((await screen.findByRole('status')).textContent).toContain(
      'Go for something new',
    );
  });

  it('says what matters', async () => {
    mountFinderTeaser();

    expect(
      (await screen.findAllByText('Who is it for?', { selector: 'h3' })).length,
    ).toBeGreaterThan(0);
  });

  function mountFinderTeaser({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: GuidedSearchSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuidedSearchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(FinderTeaserWidget);
  }
});
