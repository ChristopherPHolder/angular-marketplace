import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  QuotasSeed,
  provideQuotasFakes,
} from '@marketplace/quoting/quotas/testing';
import { TeamLeadersWidget } from '../team-leaders-widget/team-leaders-widget';

describe(TeamLeadersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountTeamLeaders({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(goalMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountTeamLeaders({ label: 'In a tab' });

    await screen.findAllByText(goalMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Furthest along' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountTeamLeaders({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No target is set');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTeamLeaders({ seed: { goals: [] } });

    const words = await screen.findByText('No target is set');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTeamLeaders({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTeamLeaders();

    expect(
      (await screen.findAllByText(goalMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountTeamLeaders({
    seed = { goals: goalMother.list(4, { status: 'on-track', current: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: QuotasSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQuotasFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TeamLeadersWidget);
    return repository;
  }
});
