import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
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
import { SlowRulesWidget } from '../slow-rules-widget/slow-rules-widget';

const reportsInTest = [
  reportMother.build({ id: 'demo:1', title: 'Fee decisions', rows: 5200 }),
  reportMother.build({ id: 'demo:2', title: 'Limit decisions', rows: 2100 }),
  reportMother.build({ id: 'demo:3', title: 'Routing decisions', rows: 800 }),
];

describe(SlowRulesWidget, () => {
  it('says which was the highest', async () => {
    mountSlowRules();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Fee decisions');
  });

  it('has every number in its table', async () => {
    mountSlowRules();
    const table = within(await screen.findByRole('table', { name: 'Lines' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountSlowRules({ seed: { reports: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was traced');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSlowRules({ seed: { reports: [] } });

    const words = await screen.findByText('Nothing was traced');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSlowRules({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSlowRules({
    seed = { reports: reportsInTest },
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
    TestBed.createComponent(SlowRulesWidget);
    return repository;
  }
});
