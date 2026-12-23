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
  FleetOfAssetsSeed,
  provideFleetOfAssetsFakes,
} from '@marketplace/rentals/fleet-of-assets/testing';
import { InRepairWidget } from '../in-repair-widget/in-repair-widget';

describe(InRepairWidget, () => {
  it('shows no more than the market wants', async () => {
    mountInRepair({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(assetMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountInRepair({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'In the workshop' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountInRepair({ seed: { assets: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is being repaired');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountInRepair({ seed: { assets: [] } });

    const words = await screen.findByText('Nothing is being repaired');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountInRepair({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountInRepair();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountInRepair({
    seed = {
      assets: assetMother.list(4, {
        status: 'workshop',
        serviceDueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FleetOfAssetsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFleetOfAssetsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(InRepairWidget);
    return repository;
  }
});
