import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReportRepositoryFake,
  reportMother,
} from '@marketplace/entities/report/testing';
import {
  DecisionLogSeed,
  provideDecisionLogFakes,
} from '@marketplace/rules-engine/decision-log/testing';
import { UnexpectedResultsWidget } from '../unexpected-results-widget/unexpected-results-widget';

describe(UnexpectedResultsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnexpectedResults({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(reportMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnexpectedResults({ label: 'In a tab' });

    await screen.findAllByText(reportMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Results to look at' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnexpectedResults({
      seed: { reports: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing unexpected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnexpectedResults({ seed: { reports: [] } });

    const words = await screen.findByText('Nothing unexpected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnexpectedResults({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnexpectedResults();

    expect(
      (await screen.findAllByText(reportMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnexpectedResults({
    seed = {
      reports: reportMother.list(4, {
        status: 'draft',
        lastRunAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DecisionLogSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDecisionLogFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ReportRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnexpectedResultsWidget);
    return repository;
  }
});
