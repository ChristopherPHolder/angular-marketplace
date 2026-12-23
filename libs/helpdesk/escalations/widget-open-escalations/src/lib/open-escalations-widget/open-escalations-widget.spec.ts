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
  EscalationsSeed,
  provideEscalationsFakes,
} from '@marketplace/helpdesk/escalations/testing';
import { OpenEscalationsWidget } from '../open-escalations-widget/open-escalations-widget';

describe(OpenEscalationsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOpenEscalations({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(caseMother.list(4).map((one) => one.subject))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountOpenEscalations({ label: 'In a tab' });

    await screen.findAllByText(caseMother.list(1)[0].subject);
    expect(
      screen.queryByRole('heading', { name: 'Open escalations' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOpenEscalations({
      seed: { cases: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is escalated');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOpenEscalations({ seed: { cases: [] } });

    const words = await screen.findByText('Nothing is escalated');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOpenEscalations({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOpenEscalations();

    expect(
      (await screen.findAllByText(caseMother.list(1)[0].subject)).length,
    ).toBeGreaterThan(0);
  });

  function mountOpenEscalations({
    seed = {
      cases: caseMother.list(4, {
        status: 'open',
        openedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EscalationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEscalationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OpenEscalationsWidget);
    return repository;
  }
});
