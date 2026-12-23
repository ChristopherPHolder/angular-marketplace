import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/repairs/today/testing';
import { WorkshopLoadWidget } from '../workshop-load-widget/workshop-load-widget';

describe(WorkshopLoadWidget, () => {
  it('names the groups and what they come to', async () => {
    mountWorkshopLoad();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountWorkshopLoad({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountWorkshopLoad({
      seed: { repairs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('The workshop has nothing to do');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWorkshopLoad({ seed: { repairs: [] } });

    const words = await screen.findByText('The workshop has nothing to do');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWorkshopLoad({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWorkshopLoad({
    seed = { repairs: repairMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(RepairRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WorkshopLoadWidget);
    return repository;
  }
});
