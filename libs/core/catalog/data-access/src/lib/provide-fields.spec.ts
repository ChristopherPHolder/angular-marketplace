import { Component, ErrorHandler, Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  FieldDefinition,
  FieldRegistry,
  FieldSurface,
} from '@marketplace/core/catalog/util';
import { provideFields } from './provide-fields';

describe(provideFields, () => {
  it('finds every surface of a type once it is loaded', async () => {
    const { fields } = createRegistry();
    expect(fields.find('price', 'display')).toBeUndefined();

    await fields.preload(['price']);

    expect(fields.find('price', 'display')).toBe(PriceField);
    expect(fields.find('price', 'filter')).toBe(PriceField);
  });

  it('downloads only what is asked for, and once', async () => {
    const { fields, downloads } = createRegistry();

    await Promise.all([
      fields.preload(['price', 'price'], ['display']),
      fields.preload(['price'], ['display']),
    ]);

    expect(downloads).toEqual(['price/display']);
  });

  it('skips a type that does not exist', async () => {
    const { fields } = createRegistry();

    await fields.preload(['aura', 'price'], ['display']);

    expect(fields.find('aura', 'display')).toBeUndefined();
    expect(fields.find('price', 'display')).toBe(PriceField);
  });

  it('reports a failed download and tries again the next time', async () => {
    const { fields, reported } = createRegistry();

    await fields.preload(['flaky'], ['display']);
    expect(reported).toEqual([new Error('Offline')]);
    await fields.preload(['flaky'], ['display']);

    expect(fields.find('flaky', 'display')).toBe(PriceField);
  });

  function createRegistry() {
    const downloads: string[] = [];
    const reported: unknown[] = [];
    let isOffline = true;
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ErrorHandler,
          useValue: { handleError: (error: unknown) => reported.push(error) },
        },
        provideFields([
          define('price', async (surface) => {
            downloads.push(`price/${surface}`);
            return PriceField;
          }),
        ]),
        provideFields([
          define('flaky', async () => {
            if (!isOffline) return PriceField;
            isOffline = false;
            throw new Error('Offline');
          }),
        ]),
      ],
    });
    return { fields: TestBed.inject(FieldRegistry), downloads, reported };
  }

  function define(
    type: string,
    load: (surface: FieldSurface) => Promise<Type<unknown>>,
  ): FieldDefinition {
    return {
      type,
      load: {
        display: () => load('display'),
        'card-label': () => load('card-label'),
        filter: () => load('filter'),
        'form-input': () => load('form-input'),
        'comparison-cell': () => load('comparison-cell'),
        'table-cell': () => load('table-cell'),
        settings: () => load('settings'),
      },
    };
  }
});

@Component({ selector: 'core-price-field', template: '' })
class PriceField {}
