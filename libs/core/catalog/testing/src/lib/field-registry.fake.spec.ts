import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FieldRegistry, groupAttributes } from '@marketplace/core/catalog/util';
import {
  FieldRegistryFake,
  provideFieldRegistryFake,
} from './field-registry.fake';
import { apartment, createApartmentValues } from './listing-types';

describe(FieldRegistryFake, () => {
  it('finds what the test gave it', () => {
    const { fields, fake } = createFake();

    fake.setFields({ 'price/display': PriceField });

    expect(fields.find('price', 'display')).toBe(PriceField);
    expect(fields.find('price', 'filter')).toBeUndefined();
  });

  it('remembers what was asked for', async () => {
    const { fields, fake } = createFake();

    await fields.preload(['price'], ['display', 'filter']);
    await fields.preload(['colour']);

    expect(fake.getPreloaded()).toEqual([
      'price/display',
      'price/filter',
      'colour',
    ]);
  });

  function createFake() {
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    return {
      fields: TestBed.inject(FieldRegistry),
      fake: TestBed.inject(FieldRegistryFake),
    };
  }
});

describe(createApartmentValues, () => {
  it('says something about every attribute of the apartment', () => {
    const groups = groupAttributes(apartment, createApartmentValues());

    expect(groups.map(({ attributes }) => attributes.length)).toEqual([4, 1]);
  });
});

@Component({ selector: 'core-price-field', template: '' })
class PriceField {}
