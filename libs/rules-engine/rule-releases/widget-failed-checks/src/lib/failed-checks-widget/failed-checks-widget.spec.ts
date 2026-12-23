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
import { FailedChecksWidget } from '../failed-checks-widget/failed-checks-widget';

describe(FailedChecksWidget, () => {
  it('names the groups and what they come to', async () => {
    mountFailedChecks();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountFailedChecks({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountFailedChecks({
      seed: { releases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No releases yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFailedChecks({ seed: { releases: [] } });

    const words = await screen.findByText('No releases yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFailedChecks({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountFailedChecks({
    seed = { releases: releaseMother.list(4) },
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
    TestBed.createComponent(FailedChecksWidget);
    return repository;
  }
});
