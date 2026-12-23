import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import {
  PoliciesSeed,
  providePoliciesFakes,
} from '@marketplace/returns-center/policies/testing';
import { ExceptionsMadeWidget } from '../exceptions-made-widget/exceptions-made-widget';

describe(ExceptionsMadeWidget, () => {
  it('shows no more than the market wants', async () => {
    mountExceptionsMade({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(policyMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountExceptionsMade({ label: 'In a tab' });

    await screen.findAllByText(policyMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Policies under review' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountExceptionsMade({
      seed: { policies: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No exceptions were made');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExceptionsMade({ seed: { policies: [] } });

    const words = await screen.findByText('No exceptions were made');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExceptionsMade({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountExceptionsMade();

    expect(
      (await screen.findAllByText(policyMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountExceptionsMade({
    seed = {
      policies: policyMother.list(4, {
        status: 'review',
        reviewAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PoliciesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePoliciesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PolicyRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExceptionsMadeWidget);
    return repository;
  }
});
