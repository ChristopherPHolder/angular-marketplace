import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FormRepositoryFake,
  formMother,
} from '@marketplace/entities/form/testing';
import {
  ChangeRequestsSeed,
  provideChangeRequestsFakes,
} from '@marketplace/projects/change-requests/testing';
import { TimeAddedWidget } from '../time-added-widget/time-added-widget';

describe(TimeAddedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountTimeAdded();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountTimeAdded({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountTimeAdded({ seed: { forms: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was requested');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTimeAdded({ seed: { forms: [] } });

    const words = await screen.findByText('Nothing was requested');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTimeAdded({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTimeAdded({
    seed = { forms: formMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ChangeRequestsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideChangeRequestsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(FormRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TimeAddedWidget);
    return repository;
  }
});
