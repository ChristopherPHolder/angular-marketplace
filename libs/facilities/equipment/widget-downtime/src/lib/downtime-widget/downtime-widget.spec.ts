import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  EquipmentSeed,
  provideEquipmentFakes,
} from '@marketplace/facilities/equipment/testing';
import { DowntimeWidget } from '../downtime-widget/downtime-widget';

describe(DowntimeWidget, () => {
  it('adds up what counts', async () => {
    mountDowntime();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountDowntime({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('There is no equipment');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDowntime({ seed: { assets: [] } });

    const words = await screen.findByText('There is no equipment');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDowntime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDowntime({
    seed = { assets: assetMother.list(4, { status: 'retired' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: EquipmentSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideEquipmentFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DowntimeWidget);
    return repository;
  }
});
