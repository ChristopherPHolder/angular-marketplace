import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  AnyRecord,
  RecordKind,
  recordData,
} from '@marketplace/records/parts/util';
import { RecordTable } from './record-table';

interface Boat extends AnyRecord {
  readonly name: string;
  readonly status: string;
  readonly hull: string;
  readonly price: { readonly amount: number; readonly currency: string };
  readonly builtAt?: string;
  readonly length: number;
  readonly share: number;
  readonly rating: number;
  readonly isForSale: boolean;
}

describe(RecordTable, () => {
  it('writes every value the way its column says', async () => {
    mountTable([BOAT]);

    await screen.findByRole('row', { name: /Red Sail/ });

    expect(screen.getAllByRole('cell').map(textOf)).toEqual([
      '[afloat]',
      'Steel hull',
      '€700',
      'Mar 2, 2026',
      '12 meters',
      '12.5%',
      '4 / 5',
      'Yes',
    ]);
  });

  it('leaves out what is not known, and has a link only where there is a page', async () => {
    mountTable([{ ...BOAT, builtAt: undefined }]);

    expect(await screen.findByText('–')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('leads to the page about one', async () => {
    mountTable([BOAT], 'harbour/boat');

    const link = await screen.findByRole('link', { name: 'Red Sail' });
    expect(link.getAttribute('href')).toContain('harbour/boat/demo:1');
  });

  const textOf = (cell: HTMLElement) =>
    cell.textContent?.replace(/\s+/g, ' ').trim();

  function mountTable(records: readonly Boat[], link?: string) {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    TestBed.createComponent(RecordTable, {
      bindings: [
        inputBinding('kind', () => KIND),
        inputBinding('records', () => records),
        inputBinding('label', () => 'Boats'),
        inputBinding('link', () => link),
      ],
    });
  }
});

@Component({ template: '[{{ boat().status }}]' })
class BoatLabel {
  readonly boat = input.required<Boat>();
}

class Boats {
  one(): never {
    throw new Error('Not asked for');
  }
  list(): never {
    throw new Error('Not asked for');
  }
}

const BOAT: Boat = {
  id: 'demo:1',
  name: 'Red Sail',
  status: 'afloat',
  hull: 'steel',
  price: { amount: 700, currency: 'EUR' },
  builtAt: '2026-03-02T10:00:00Z',
  length: 12,
  share: 12.5,
  rating: 4,
  isForSale: true,
};

const KIND: RecordKind = {
  data: recordData<Boat>({
    loader: Boats,
    repository: Boats,
    label: 'Boat',
    failed: 'We couldn’t load the boats',
    titleOf: ({ name }) => name,
    sort: 'name',
    choices: { hull: [{ value: 'steel', label: 'Steel hull' }] },
    columns: [
      { name: 'status', label: 'Status', kind: 'status' },
      { name: 'hull', label: 'Hull', kind: 'choice' },
      { name: 'price', label: 'Price', kind: 'money' },
      { name: 'builtAt', label: 'Built', kind: 'date' },
      { name: 'length', label: 'Length', kind: 'number', measure: 'meter' },
      { name: 'share', label: 'Share', kind: 'percentage' },
      { name: 'rating', label: 'Rating', kind: 'rating' },
      { name: 'isForSale', label: 'For sale', kind: 'flag' },
    ],
  }),
  views: {
    input: 'boat',
    inputs: 'boats',
    ways: BoatLabel,
    row: BoatLabel,
    card: BoatLabel,
    label: BoatLabel,
    inspector: BoatLabel,
    looks: [],
  },
};
