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
  UnitsSeed,
  provideUnitsFakes,
} from '@marketplace/organization/units/testing';
import { UnitsWithoutApproverWidget } from '../units-without-approver-widget/units-without-approver-widget';

describe(UnitsWithoutApproverWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountUnitsWithoutApprover({
      seed: { addresses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every place has somebody');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnitsWithoutApprover({ seed: { addresses: [] } });

    const words = await screen.findByText('Every place has somebody');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnitsWithoutApprover({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnitsWithoutApprover();

    expect(
      (
        await screen.findAllByText(addressMother.list(1)[0].street, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountUnitsWithoutApprover({
    seed = { addresses: addressMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: UnitsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideUnitsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AddressRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnitsWithoutApproverWidget);
    return repository;
  }
});
