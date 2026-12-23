import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { experimentTitle } from '@marketplace/entities/experiment/model';
import {
  ExperimentRepositoryFake,
  experimentMother,
} from '@marketplace/entities/experiment/testing';
import {
  ScenariosSeed,
  provideScenariosFakes,
} from '@marketplace/planning/scenarios/testing';
import { WhatIfScenariosPage } from '../what-if-scenarios-page/what-if-scenarios-page';

describe(WhatIfScenariosPage, () => {
  it('shows what there is', async () => {
    const experiments = experimentMother.list(3, {});
    await openPage({ experiments });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'What-if scenarios',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(experimentTitle(experiments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      experiments: [
        experimentMother.build({ id: 'demo:1', name: 'Lantern' }),
        experimentMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ experiments: experimentMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const experiments = experimentMother.list(1, {});
    await openPage({ experiments }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ExperimentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(experimentTitle(experiments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      experiments: experimentMother.list(2, { status: 'draft' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ExperimentRepositoryFake)
          .getExperiments()
          .map(({ status }) => status),
      )
      .toEqual(['running', 'running']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = experimentMother.list(2);
    await openPage(
      {
        experiments: [
          { ...first, status: 'draft' },
          { ...second, status: 'running' },
        ],
      },
      '?status=running',
    );

    expect(
      (await screen.findAllByText(experimentTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(experimentTitle(first))).toEqual([]);
  });

  async function openPage(seed: ScenariosSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideScenariosFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: WhatIfScenariosPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ExperimentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
