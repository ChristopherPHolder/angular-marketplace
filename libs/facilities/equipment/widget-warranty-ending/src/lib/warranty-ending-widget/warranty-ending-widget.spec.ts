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
import { WarrantyEndingWidget } from '../warranty-ending-widget/warranty-ending-widget';

describe(WarrantyEndingWidget, () => {
  it('counts down to the next one', async () => {
    mountWarrantyEnding();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountWarrantyEnding({
      seed: { assets: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No service is due')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountWarrantyEnding({
      seed: { assets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No service is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWarrantyEnding({ seed: { assets: [] } });

    const words = await screen.findByText('No service is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWarrantyEnding({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountWarrantyEnding({
    seed = {
      assets: [
        assetMother.build({
          id: 'demo:1',
          status: 'available',
          serviceDueAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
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
    TestBed.createComponent(WarrantyEndingWidget);
    return repository;
  }
});
