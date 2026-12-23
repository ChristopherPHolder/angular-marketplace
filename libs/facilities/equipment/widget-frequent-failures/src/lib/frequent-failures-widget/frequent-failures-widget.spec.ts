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
import { FrequentFailuresWidget } from '../frequent-failures-widget/frequent-failures-widget';

describe(FrequentFailuresWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFrequentFailures({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountFrequentFailures({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'In for repair' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFrequentFailures({
      seed: { assets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is broken');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFrequentFailures({ seed: { assets: [] } });

    const words = await screen.findByText('Nothing is broken');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFrequentFailures({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFrequentFailures();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFrequentFailures({
    seed = { assets: assetMother.list(4, { status: 'workshop' }) },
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
    TestBed.createComponent(FrequentFailuresWidget);
    return repository;
  }
});
