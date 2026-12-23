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
  UnderwritingSeed,
  provideUnderwritingFakes,
} from '@marketplace/insurance/underwriting/testing';
import { DeclinedShareWidget } from '../declined-share-widget/declined-share-widget';

describe(DeclinedShareWidget, () => {
  it('adds up what counts', async () => {
    mountDeclinedShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountDeclinedShare({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No decisions yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDeclinedShare({ seed: { tasks: [] } });

    const words = await screen.findByText('No decisions yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDeclinedShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDeclinedShare({
    seed = { tasks: taskMother.list(4, { status: 'cancelled' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: UnderwritingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideUnderwritingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DeclinedShareWidget);
    return repository;
  }
});
