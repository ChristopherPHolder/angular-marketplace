import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  DropOffSeed,
  provideDropOffFakes,
} from '@marketplace/returns-center/drop-off/testing';
import { NearestDropOffWidget } from '../nearest-drop-off-widget/nearest-drop-off-widget';

describe(NearestDropOffWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountNearestDropOff({
      seed: { addresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No places to drop off');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNearestDropOff({ seed: { addresses: [] } });

    const words = await screen.findByText('No places to drop off');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNearestDropOff({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNearestDropOff();

    expect(
      (
        await screen.findAllByText(addressMother.list(1)[0].street, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountNearestDropOff({
    seed = { addresses: addressMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DropOffSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDropOffFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NearestDropOffWidget);
    return repository;
  }
});
