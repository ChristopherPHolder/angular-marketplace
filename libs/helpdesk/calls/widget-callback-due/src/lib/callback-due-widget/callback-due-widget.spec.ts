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
  CallsSeed,
  provideCallsFakes,
} from '@marketplace/helpdesk/calls/testing';
import { CallbackDueWidget } from '../callback-due-widget/callback-due-widget';

describe(CallbackDueWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCallbackDue({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(caseMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountCallbackDue({ label: 'In a tab' });

    await screen.findAllByText(caseMother.list(1)[0].subject);
    expect(screen.queryByRole('heading', { name: 'Call back' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCallbackDue({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody waits for a call');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCallbackDue({ seed: { cases: [] } });

    const words = await screen.findByText('Nobody waits for a call');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCallbackDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCallbackDue();

    expect(
      (await screen.findAllByText(caseMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountCallbackDue({
    seed = {
      cases: caseMother.list(4, {
        status: 'waiting',
        answerBy: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CallsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCallsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CallbackDueWidget);
    return repository;
  }
});
