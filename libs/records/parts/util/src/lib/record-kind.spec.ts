import { AnyRecord, fieldOf, recordData } from './record-kind';

interface Boat extends AnyRecord {
  readonly sail: string;
}

describe(recordData, () => {
  it('keeps what a kind says about itself', () => {
    const data = recordData<Boat>({
      loader: Boats,
      repository: Boats,
      label: 'Boat',
      failed: 'We couldn’t load the boats',
      titleOf: ({ sail }) => sail,
      sort: 'sail',
      choices: {},
      columns: [{ name: 'sail', label: 'Sail', kind: 'text' }],
    });
    const boat: Boat = { id: 'demo:1', sail: 'Red' };

    expect(data.titleOf(boat)).toBe('Red');
    expect(fieldOf(boat, data.columns[0].name)).toBe('Red');
  });
});

class Boats {
  one(): never {
    throw new Error('Not asked for');
  }
  list(): never {
    throw new Error('Not asked for');
  }
}
