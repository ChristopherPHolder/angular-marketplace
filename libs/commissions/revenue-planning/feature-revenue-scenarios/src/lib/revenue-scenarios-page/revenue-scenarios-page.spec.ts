import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RevenuePlanningSeed,
  provideRevenuePlanningFakes,
} from '@marketplace/commissions/revenue-planning/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { RevenueScenariosPage } from '../revenue-scenarios-page/revenue-scenarios-page';

describe(RevenueScenariosPage, () => {
  it('shows what there is', async () => {
    const goals = goalMother.list(3, {});
    await openPage({ goals });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Revenue scenarios',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(goalTitle(goals[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      goals: [
        goalMother.build({ id: 'demo:1', title: 'Lantern' }),
        goalMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ goals: goalMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const goals = goalMother.list(1, {});
    await openPage({ goals }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(GoalRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(goalTitle(goals[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ goals: goalMother.list(2, { status: 'on-track' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as at risk (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(GoalRepositoryFake)
          .getGoals()
          .map(({ status }) => status),
      )
      .toEqual(['at-risk', 'at-risk']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = goalMother.list(2);
    await openPage(
      {
        goals: [
          { ...first, status: 'on-track' },
          { ...second, status: 'at-risk' },
        ],
      },
      '?status=at-risk',
    );

    expect(
      (await screen.findAllByText(goalTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(goalTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: RevenuePlanningSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideRevenuePlanningFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RevenueScenariosPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(GoalRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
