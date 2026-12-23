import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StoreRepositoryFake,
  storeMother,
} from '@marketplace/entities/store/testing';
import {
  CapacitySeed,
  provideCapacityFakes,
} from '@marketplace/planning/capacity/testing';
import { LabourNeedWidget } from '../labour-need-widget/labour-need-widget';

describe(LabourNeedWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLabourNeed({ options: { count: 2 } });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(screen.queryByText(storeMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountLabourNeed({ label: 'In a tab' });

    await screen.findAllByText(storeMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Stores to staff' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLabourNeed({ seed: { stores: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every store is staffed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLabourNeed({ seed: { stores: [] } });

    const words = await screen.findByText('Every store is staffed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLabourNeed({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLabourNeed();

    expect(
      (await screen.findAllByText(storeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountLabourNeed({
    seed = { stores: storeMother.list(4, { status: 'planned' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CapacitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCapacityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StoreRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LabourNeedWidget);
    return repository;
  }
});
