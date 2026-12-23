import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ProjectRepositoryFake,
  projectMother,
} from '@marketplace/entities/project/testing';
import {
  ChangeRequestsSeed,
  provideChangeRequestsFakes,
} from '@marketplace/projects/change-requests/testing';
import { CostAddedWidget } from '../cost-added-widget/cost-added-widget';

describe(CostAddedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountCostAdded();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountCostAdded({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountCostAdded({ seed: { projects: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing has a budget');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCostAdded({ seed: { projects: [] } });

    const words = await screen.findByText('Nothing has a budget');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCostAdded({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCostAdded({
    seed = { projects: projectMother.list(4) },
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
    const repository = TestBed.inject(ProjectRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CostAddedWidget);
    return repository;
  }
});
