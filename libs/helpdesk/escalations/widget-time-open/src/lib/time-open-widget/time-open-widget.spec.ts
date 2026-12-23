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
  EscalationsSeed,
  provideEscalationsFakes,
} from '@marketplace/helpdesk/escalations/testing';
import { TimeOpenWidget } from '../time-open-widget/time-open-widget';

describe(TimeOpenWidget, () => {
  it('names the groups and what they come to', async () => {
    mountTimeOpen();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountTimeOpen({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountTimeOpen({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was followed up');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTimeOpen({ seed: { tasks: [] } });

    const words = await screen.findByText('Nothing was followed up');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTimeOpen({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTimeOpen({
    seed = { tasks: taskMother.list(4) },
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
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TimeOpenWidget);
    return repository;
  }
});
