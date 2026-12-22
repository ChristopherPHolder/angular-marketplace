import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createMapProviderConnection } from '@marketplace/sources/map-provider/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createMapProviderAddressSource } from './create-map-provider-address-source';
import { fromAddress, toAddress } from './to-address';

const theirs = {
  id: '7',
  nickname: 'Home',
  owner_ref: 'demo:7',
  owner_name: 'A name',
  addressee: 'Ada Field',
  line_1: '12 Harbour Street',
  line_2: '2nd floor',
  postcode: '10200',
  locality: 'Eastmere',
  country_code: 'AT',
  contact_phone: '+00 555 0122',
  position: [-30.21, 44.12],
  purpose: 'BILL_TO',
  is_default: true,
  courier_note: 'Ring twice',
} as const;
const ours = {
  id: 'map-provider:7',
  label: 'Home',
  userId: 'demo:7',
  userName: 'A name',
  recipient: 'Ada Field',
  street: '12 Harbour Street',
  extra: '2nd floor',
  postalCode: '10200',
  city: 'Eastmere',
  country: 'AT',
  phone: '+00 555 0122',
  coordinates: { latitude: 44.12, longitude: -30.21 },
  use: 'billing',
  preferred: true,
  instructions: 'Ring twice',
} as const;

describe(toAddress, () => {
  it('says in our terms what they say in theirs', () => {
    expect(toAddress(theirs)).toEqual(ours);
  });

  it('copes with a word it never heard', () => {
    expect(toAddress({ ...theirs, purpose: 'brand-new' }).use).toBe('delivery');
  });
});

describe(fromAddress, () => {
  it('leaves out what they decide themselves', () => {
    expect(fromAddress(ours)).toEqual({
      nickname: 'Home',
      owner_ref: 'demo:7',
      addressee: 'Ada Field',
      line_1: '12 Harbour Street',
      line_2: '2nd floor',
      postcode: '10200',
      locality: 'Eastmere',
      country_code: 'AT',
      contact_phone: '+00 555 0122',
      position: [-30.21, 44.12],
      purpose: 'BILL_TO',
      is_default: true,
      courier_note: 'Ring twice',
    });
  });
});

describe(createMapProviderAddressSource, () => {
  it('has what is there, under ids that name the source', async () => {
    const { items, total } = await setup().list({ pageSize: 100 });

    expect(total).toBeGreaterThan(4);
    expect(items.filter(({ id }) => !id.startsWith('map-provider:'))).toEqual(
      [],
    );
  });

  it('finds them in the order asked for, and leaves out what is missing', async () => {
    const source = setup();
    const {
      items: [first, second],
    } = await source.list();

    const found = await source.find([
      second.id,
      'map-provider:nothing',
      first.id,
    ]);

    expect(found).toEqual([second, first]);
  });

  it('makes one that can be found afterwards', async () => {
    const source = setup();

    const made = await source.create({
      label: 'Home',
      userId: 'demo:7',
      recipient: 'Ada Field',
      street: '12 Harbour Street',
      extra: '2nd floor',
      postalCode: '10200',
      city: 'Eastmere',
      country: 'AT',
      phone: '+00 555 0122',
      coordinates: { latitude: 44.12, longitude: -30.21 },
      use: 'billing',
      preferred: true,
      instructions: 'Ring twice',
    });

    expect(made.id).toMatch(/^map-provider:/);
    expect(await source.find([made.id])).toEqual([made]);
  });

  it('changes one thing and keeps the rest', async () => {
    const source = setup();
    const {
      items: [before],
    } = await source.list();

    await source.change(before.id, { label: 'Something else' });

    expect(await source.find([before.id])).toEqual([
      { ...before, label: 'Something else' },
    ]);
  });
});

function setup() {
  const harbour = mergeConfiguration({
    market: 'harbour',
    catalog: {
      bicycle: {
        label: 'Bicycle',
        attributes: [
          { name: 'gears', label: 'Gears', type: 'number', required: true },
        ],
      },
    },
  });
  return createMapProviderAddressSource(
    harbour,
    createMapProviderConnection({ now: fixedClock().now }),
  );
}
