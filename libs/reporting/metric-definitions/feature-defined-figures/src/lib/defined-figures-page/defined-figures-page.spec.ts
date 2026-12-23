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
import { metricTitle } from '@marketplace/entities/metric/model';
import {
  MetricRepositoryFake,
  metricMother,
} from '@marketplace/entities/metric/testing';
import {
  MetricDefinitionsSeed,
  provideMetricDefinitionsFakes,
} from '@marketplace/reporting/metric-definitions/testing';
import { DefinedFiguresPage } from '../defined-figures-page/defined-figures-page';

describe(DefinedFiguresPage, () => {
  it('shows what there is', async () => {
    const metrics = metricMother.list(3, {});
    await openPage({ metrics });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Defined figures' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(metricTitle(metrics[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      metrics: [
        metricMother.build({ id: 'demo:1', label: 'Lantern' }),
        metricMother.build({ id: 'demo:2', label: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ metrics: metricMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const metrics = metricMother.list(1, {});
    await openPage({ metrics }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(MetricRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(metricTitle(metrics[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ metrics: metricMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(MetricRepositoryFake).getMetrics().length)
      .toBe(1);
  });

  async function openPage(
    seed: MetricDefinitionsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideMetricDefinitionsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DefinedFiguresPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MetricRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
