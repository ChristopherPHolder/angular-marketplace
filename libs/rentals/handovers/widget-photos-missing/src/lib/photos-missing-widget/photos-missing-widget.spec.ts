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
  HandoversSeed,
  provideHandoversFakes,
} from '@marketplace/rentals/handovers/testing';
import { PhotosMissingWidget } from '../photos-missing-widget/photos-missing-widget';

describe(PhotosMissingWidget, () => {
  it('adds up what counts', async () => {
    mountPhotosMissing();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountPhotosMissing({ seed: { tasks: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There are no handovers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPhotosMissing({ seed: { tasks: [] } });

    const words = await screen.findByText('There are no handovers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPhotosMissing({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPhotosMissing({
    seed = { tasks: taskMother.list(4, { status: 'done' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HandoversSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHandoversFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TaskRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PhotosMissingWidget);
    return repository;
  }
});
