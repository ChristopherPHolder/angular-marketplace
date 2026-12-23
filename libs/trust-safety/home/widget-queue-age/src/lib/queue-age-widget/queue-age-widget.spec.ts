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
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/trust-safety/home/testing';
import { QueueAgeWidget } from '../queue-age-widget/queue-age-widget';

describe(QueueAgeWidget, () => {
  it('counts down to the next one', async () => {
    mountQueueAge();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountQueueAge({ seed: { tasks: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('The queue is empty')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountQueueAge({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('The queue is empty');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountQueueAge({ seed: { tasks: [] } });

    const words = await screen.findByText('The queue is empty');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountQueueAge({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountQueueAge({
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
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(QueueAgeWidget);
    return repository;
  }
});
