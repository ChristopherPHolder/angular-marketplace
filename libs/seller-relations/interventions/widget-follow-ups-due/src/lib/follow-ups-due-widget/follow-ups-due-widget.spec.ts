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
  InterventionsSeed,
  provideInterventionsFakes,
} from '@marketplace/seller-relations/interventions/testing';
import { FollowUpsDueWidget } from '../follow-ups-due-widget/follow-ups-due-widget';

describe(FollowUpsDueWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFollowUpsDue({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(caseMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFollowUpsDue({ label: 'In a tab' });

    await screen.findAllByText(caseMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Follow-ups due' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFollowUpsDue({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No follow-up is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFollowUpsDue({ seed: { cases: [] } });

    const words = await screen.findByText('No follow-up is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFollowUpsDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFollowUpsDue();

    expect(
      (await screen.findAllByText(caseMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountFollowUpsDue({
    seed = {
      cases: caseMother.list(4, {
        status: 'waiting',
        answerBy: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InterventionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInterventionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FollowUpsDueWidget);
    return repository;
  }
});
