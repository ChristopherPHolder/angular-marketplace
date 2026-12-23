import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  ProblemRecordsSeed,
  provideProblemRecordsFakes,
} from '@marketplace/helpdesk/problem-records/testing';
import { AffectedCustomersWidget } from '../affected-customers-widget/affected-customers-widget';

describe(AffectedCustomersWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAffectedCustomers({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(caseMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAffectedCustomers({ label: 'In a tab' });

    await screen.findAllByText(caseMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Affected customers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAffectedCustomers({
      seed: { cases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is affected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAffectedCustomers({ seed: { cases: [] } });

    const words = await screen.findByText('Nobody is affected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAffectedCustomers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAffectedCustomers();

    expect(
      (await screen.findAllByText(caseMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountAffectedCustomers({
    seed = {
      cases: caseMother.list(4, {
        status: 'open',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ProblemRecordsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideProblemRecordsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AffectedCustomersWidget);
    return repository;
  }
});
