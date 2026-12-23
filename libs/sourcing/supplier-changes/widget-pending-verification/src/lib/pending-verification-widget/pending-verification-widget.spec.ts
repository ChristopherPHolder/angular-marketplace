import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TaskRepositoryFake,
  taskMother,
} from '@marketplace/entities/task/testing';
import {
  SupplierChangesSeed,
  provideSupplierChangesFakes,
} from '@marketplace/sourcing/supplier-changes/testing';
import { PendingVerificationWidget } from '../pending-verification-widget/pending-verification-widget';

describe(PendingVerificationWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPendingVerification({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(taskMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountPendingVerification({ label: 'In a tab' });

    await screen.findAllByText(taskMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Changes to verify' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPendingVerification({
      seed: { tasks: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits for a check');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPendingVerification({ seed: { tasks: [] } });

    const words = await screen.findByText('Nothing waits for a check');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPendingVerification({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPendingVerification();

    expect(
      (await screen.findAllByText(taskMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountPendingVerification({
    seed = {
      tasks: taskMother.list(4, {
        status: 'open',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierChangesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierChangesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PendingVerificationWidget);
    return repository;
  }
});
