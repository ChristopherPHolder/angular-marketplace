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
  InspectionSeed,
  provideInspectionFakes,
} from '@marketplace/returns-center/inspection/testing';
import { InspectorPaceWidget } from '../inspector-pace-widget/inspector-pace-widget';

describe(InspectorPaceWidget, () => {
  it('adds up what counts', async () => {
    mountInspectorPace();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountInspectorPace({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No inspections yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountInspectorPace({ seed: { tasks: [] } });

    const words = await screen.findByText('No inspections yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInspectorPace({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountInspectorPace({
    seed = { tasks: taskMother.list(4, { status: 'done' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InspectionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInspectionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(InspectorPaceWidget);
    return repository;
  }
});
