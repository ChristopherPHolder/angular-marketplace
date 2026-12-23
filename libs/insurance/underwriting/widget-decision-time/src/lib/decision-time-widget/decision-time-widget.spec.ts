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
import { DecisionTimeWidget } from '../decision-time-widget/decision-time-widget';

describe(DecisionTimeWidget, () => {
  it('counts down to the next one', async () => {
    mountDecisionTime();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDecisionTime({ seed: { tasks: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('Nothing is due')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDecisionTime({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDecisionTime({ seed: { tasks: [] } });

    const words = await screen.findByText('Nothing is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDecisionTime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDecisionTime({
    seed = {
      tasks: [
        taskMother.build({
          id: 'demo:1',
          status: 'open',
          dueAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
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
    TestBed.createComponent(DecisionTimeWidget);
    return repository;
  }
});
