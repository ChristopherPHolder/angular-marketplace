import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { createFoundPlace } from '@marketplace/core/maps/testing';
import { CarriagePlace } from '@marketplace/services/transport/util';
import { PlaceSearch } from './place-search';

describe(PlaceSearch, () => {
  it('says what somebody types, and which place they mean', async () => {
    const { searched, chosen } = mountSearch();
    const field = await screen.findByRole('combobox', { name: 'To where?' });

    await userEvent.type(field, 'Mill{Enter}');

    expect(searched).toContain('Mill');
    expect(chosen).toEqual([
      {
        id: 'Mill Lane 4',
        label: 'Mill Lane 4',
        coordinates: { latitude: 41, longitude: -30 },
      },
    ]);
  });

  it('shows a place that came with the address of the page', async () => {
    mountSearch({
      label: 'Old Quay 2',
      coordinates: { latitude: 40, longitude: -30 },
    });

    await expect
      .poll(() => screen.getByRole<HTMLInputElement>('combobox').value)
      .toBe('Old Quay 2');
  });

  function mountSearch(place?: CarriagePlace) {
    const searched: string[] = [];
    const chosen: (CarriagePlace | undefined)[] = [];
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(PlaceSearch, {
      bindings: [
        inputBinding('label', () => 'To where?'),
        inputBinding('found', () => [
          createFoundPlace('Mill Lane 4', { latitude: 41, longitude: -30 }),
        ]),
        inputBinding('place', () => place),
        outputBinding<string>('searched', (text) => searched.push(text)),
        outputBinding<CarriagePlace | undefined>('placeChange', (one) =>
          chosen.push(one),
        ),
      ],
    });
    return { searched, chosen };
  }
});
