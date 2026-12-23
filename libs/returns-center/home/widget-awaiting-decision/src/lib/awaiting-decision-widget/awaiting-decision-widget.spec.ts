import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ClaimRepositoryFake,
  claimMother,
} from '@marketplace/entities/claim/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/returns-center/home/testing';
import { AwaitingDecisionWidget } from '../awaiting-decision-widget/awaiting-decision-widget';

describe(AwaitingDecisionWidget, () => {
  it('shows no more than the market wants', async () => {
    mountAwaitingDecision({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(claimMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountAwaitingDecision({ label: 'In a tab' });

    await screen.findAllByText(claimMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Awaiting a decision' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountAwaitingDecision({
      seed: { claims: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Everything is decided');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAwaitingDecision({ seed: { claims: [] } });

    const words = await screen.findByText('Everything is decided');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAwaitingDecision({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountAwaitingDecision();

    expect(
      (await screen.findAllByText(claimMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountAwaitingDecision({
    seed = {
      claims: claimMother.list(4, {
        status: 'escalated',
        answerBy: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ClaimRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AwaitingDecisionWidget);
    return repository;
  }
});
