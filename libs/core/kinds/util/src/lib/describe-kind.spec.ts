import { Thing } from './kind';
import { describeKind } from './describe-kind';

interface Boat extends Thing {
  readonly status: 'afloat' | 'ashore' | 'sunk';
  readonly name: string;
  readonly port: { readonly city: string };
  readonly length: number;
  readonly crew?: readonly { readonly name: string }[];
}

const BOAT_KIND = describeKind<Boat>({
  name: 'boat',
  plural: 'boats',
  label: 'Boat',
  labelMany: 'Boats',
  icon: 'gift',
  title: '{name}, {length} m',
  sort: '-length',
  search: ['name', 'crew'],
  statuses: [
    {
      value: 'afloat',
      label: 'Afloat',
      tone: 'success',
      next: ['ashore', 'sunk'],
      isOpen: true,
    },
    { value: 'ashore', label: 'Ashore', tone: 'neutral', next: ['afloat'] },
    { value: 'sunk', label: 'Sunk', tone: 'danger', next: [] },
  ],
  look: { facts: ['length'] },
  fields: [
    { name: 'name', label: 'Name', kind: 'text' },
    {
      name: 'port',
      label: 'Port',
      kind: 'object',
      fields: [{ name: 'city', label: 'City', kind: 'text' }],
    },
    { name: 'length', label: 'Length', kind: 'number' },
    {
      name: 'crew',
      label: 'Crew',
      kind: 'items',
      optional: true,
      fields: [{ name: 'name', label: 'Name', kind: 'text' }],
    },
  ],
});

const comet: Boat = {
  id: 'demo:1',
  status: 'afloat',
  name: 'Comet',
  port: { city: 'Kiel' },
  length: 9,
};
const heron: Boat = {
  id: 'demo:2',
  status: 'sunk',
  name: 'Heron',
  port: { city: 'Malmö' },
  length: 12,
  crew: [{ name: 'Ada Field' }],
};

describe(describeKind, () => {
  it('makes a title of several fields', () => {
    expect(BOAT_KIND.titleOf(comet)).toBe('Comet, 9 m');
    expect(BOAT_KIND.look.title).toEqual(['name', 'length']);
  });

  it('knows what may come after a status', () => {
    expect(BOAT_KIND.nextOf(comet)).toEqual(['ashore', 'sunk']);
    expect(BOAT_KIND.canBecome(comet, 'sunk')).toBe(true);
    expect(BOAT_KIND.canBecome(heron, 'afloat')).toBe(false);
    expect(BOAT_KIND.canBecome(heron, 'sunk')).toBe(true);
    expect(BOAT_KIND.isOpen(comet)).toBe(true);
    expect(BOAT_KIND.isOpen(heron)).toBe(false);
  });

  describe('read', () => {
    it('takes what is complete, without what nobody described', () => {
      expect(BOAT_KIND.read({ ...heron, secret: 'x' })).toEqual(heron);
    });

    it.each([
      ['a field that is always there', { ...comet, name: undefined }],
      ['a part of a field', { ...comet, port: {} }],
      ['a status there is', { ...comet, status: 'flying' }],
      ['anything at all', null],
    ])('refuses one without %s', (_, value) => {
      expect(BOAT_KIND.read(value)).toBeUndefined();
    });

    it('leaves out an optional field that makes no sense', () => {
      expect(BOAT_KIND.read({ ...comet, crew: 'Ada' })).toEqual(comet);
      expect(
        BOAT_KIND.read({ ...heron, crew: [{ name: 'Milo' }, { name: 7 }] }),
      ).toMatchObject({ crew: [{ name: 'Milo' }] });
    });
  });

  describe('select', () => {
    const boats = [comet, heron];
    const idsOf = (request?: Parameters<typeof BOAT_KIND.select>[1]) =>
      BOAT_KIND.select(boats, request).items.map(({ id }) => id);

    it('has the usual order, unless somebody asks for another', () => {
      expect(idsOf()).toEqual(['demo:2', 'demo:1']);
      expect(idsOf({ sort: undefined })).toEqual(['demo:2', 'demo:1']);
      expect(idsOf({ sort: 'name' })).toEqual(['demo:1', 'demo:2']);
    });

    it('finds words, also inside of a field, and narrows down by a part of one', () => {
      expect(idsOf({ text: 'ada' })).toEqual(['demo:2']);
      expect(idsOf({ filters: { city: 'Kiel' } })).toEqual(['demo:1']);
      expect(idsOf({ filters: { status: 'sunk' } })).toEqual(['demo:2']);
    });

    it('answers page by page', () => {
      expect(BOAT_KIND.select(boats, { page: 2, pageSize: 1 })).toEqual({
        items: [comet],
        total: 2,
        page: 2,
        pageSize: 1,
      });
    });
  });
});
