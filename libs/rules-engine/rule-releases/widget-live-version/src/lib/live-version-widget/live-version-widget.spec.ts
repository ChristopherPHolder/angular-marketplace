import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { releaseTitle } from '@marketplace/entities/release/model';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import {
  RuleReleasesSeed,
  provideRuleReleasesFakes,
} from '@marketplace/rules-engine/rule-releases/testing';
import { LiveVersionWidget } from '../live-version-widget/live-version-widget';

const release = releaseMother.build({ id: 'demo:1', status: 'live' });

describe(LiveVersionWidget, () => {
  it('leads to all about it', async () => {
    mountLiveVersion();

    const link = await screen.findByRole('link', { name: 'Open the release' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/rules-engine/rule-releases/rule-release/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountLiveVersion({
      seed: { releases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is live yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLiveVersion({ seed: { releases: [] } });

    const words = await screen.findByText('Nothing is live yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLiveVersion({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLiveVersion();

    expect(
      (await screen.findAllByText(releaseTitle(release))).length,
    ).toBeGreaterThan(0);
  });

  function mountLiveVersion({
    seed = { releases: [release] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RuleReleasesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRuleReleasesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReleaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LiveVersionWidget);
    return repository;
  }
});
