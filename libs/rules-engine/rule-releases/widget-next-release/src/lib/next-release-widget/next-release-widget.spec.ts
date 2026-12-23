import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReleaseRepositoryFake,
  releaseMother,
} from '@marketplace/entities/release/testing';
import {
  RuleReleasesSeed,
  provideRuleReleasesFakes,
} from '@marketplace/rules-engine/rule-releases/testing';
import { NextReleaseWidget } from '../next-release-widget/next-release-widget';

describe(NextReleaseWidget, () => {
  it('counts down to the next one', async () => {
    mountNextRelease();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextRelease({ seed: { releases: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No release is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextRelease({
      seed: { releases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No release is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextRelease({ seed: { releases: [] } });

    const words = await screen.findByText('No release is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextRelease({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextRelease({
    seed = {
      releases: [
        releaseMother.build({
          id: 'demo:1',
          status: 'planned',
          plannedAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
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
    TestBed.createComponent(NextReleaseWidget);
    return repository;
  }
});
