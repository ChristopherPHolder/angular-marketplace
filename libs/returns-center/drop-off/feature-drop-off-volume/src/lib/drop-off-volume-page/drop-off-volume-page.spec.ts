import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { addressTitle } from '@marketplace/entities/address/model';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import {
  DropOffSeed,
  provideDropOffFakes,
} from '@marketplace/returns-center/drop-off/testing';
import { DropOffVolumePage } from '../drop-off-volume-page/drop-off-volume-page';

describe(DropOffVolumePage, () => {
  it('shows the newest', async () => {
    openPage({ addresses: [addressMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          addressTitle(addressMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ addresses: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(addressTitle(addressMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Drop-off locations/ })
      ).getAttribute('href'),
    ).toBe('/wheels/returns-center/drop-off');
  });

  function openPage(seed: DropOffSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDropOffFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AddressRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DropOffVolumePage);
    return fake;
  }
});
