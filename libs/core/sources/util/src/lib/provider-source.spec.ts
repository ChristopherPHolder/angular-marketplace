import { describeKind } from '@marketplace/core/kinds/util';
import { providerSource } from './provider-source';
import { ourWord, ownIds } from './provider-words';

interface Parcel {
  readonly id: string;
  readonly status: 'packed' | 'sent';
  readonly name: string;
}
/** What the provider calls it. */
interface Box {
  readonly id: string;
  readonly State: string;
  readonly Text: string;
}

const PARCEL_KIND = describeKind<Parcel>({
  name: 'parcel',
  plural: 'parcels',
  label: 'Parcel',
  labelMany: 'Parcels',
  title: 'name',
  search: ['name'],
  sort: 'name',
  icon: 'box',
  look: { facts: [] },
  statuses: [
    { value: 'packed', label: 'Packed', tone: 'neutral', next: ['sent'] },
    { value: 'sent', label: 'Sent', tone: 'success', next: [] },
  ],
  fields: [{ name: 'name', label: 'Name', kind: 'text' }],
});
const STATES = { packed: 'Packed', sent: 'OnItsWay' };
const { fromOwnId, toOwnId } = ownIds('post');

describe(providerSource, () => {
  it('searches and sorts by our terms', async () => {
    const source = setup();

    const { items } = await source.list({ text: 'lamp' });

    expect(items).toEqual([{ id: 'post:2', status: 'sent', name: 'Lamp' }]);
  });

  it('finds by our ids, and leaves out what isn’t there', async () => {
    const source = setup();

    const found = await source.find(['post:1', 'post:9']);

    expect(found.map(({ id }) => id)).toEqual(['post:1']);
  });

  it('writes what somebody changes in their words', async () => {
    const source = setup();

    expect(await source.change('post:1', { status: 'sent' })).toEqual({
      id: 'post:1',
      status: 'sent',
      name: 'Chair',
    });
  });

  it('says why a change isn’t possible', async () => {
    const source = setup();

    await expect(
      source.change('post:2', { status: 'packed' }),
    ).rejects.toMatchObject({
      status: 409,
      message: "This parcel is sent and can't become packed",
    });
    await expect(source.change('post:9', {})).rejects.toMatchObject({
      status: 404,
      message: 'There is no parcel post:9',
    });
  });

  it('refuses what the provider can’t do', async () => {
    const source = setup();

    expect(source.cannot).toEqual(['remove']);
    await expect(source.remove('post:1')).rejects.toMatchObject({
      status: 405,
      message: 'Nobody can remove parcels in the post office from here',
    });
  });
});

function setup() {
  const boxes = new Map<string, Box>([
    ['1', { id: '1', State: 'Packed', Text: 'Chair' }],
    ['2', { id: '2', State: 'OnItsWay', Text: 'Lamp' }],
  ]);
  const put = (box: Box) => boxes.set(box.id, box) && box;
  return providerSource({
    kind: PARCEL_KIND,
    account: {
      provider: 'post office',
      all: async () => [...boxes.values()],
      one: async (_, id) => boxes.get(id),
      create: async (_, input) => put({ ...input, id: `${boxes.size + 1}` }),
      change: async (_, id, input) => put({ ...input, id }),
      remove: async (_, id) => void boxes.delete(id),
    },
    resource: 'boxes',
    toOwnId,
    toOurs: ({ id, State, Text }: Box): Parcel => ({
      id: fromOwnId(id),
      status: ourWord(STATES, State, 'packed'),
      name: Text,
    }),
    toTheirs: ({ status, name }: Omit<Parcel, 'id'>): Omit<Box, 'id'> => ({
      State: STATES[status],
      Text: name,
    }),
    cannot: ['remove'],
  });
}
