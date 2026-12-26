// @vitest-environment node
import { listingMother } from '@marketplace/entities/listing/testing';
import { orderMother } from '@marketplace/entities/order/testing';
import { MyContract } from '@marketplace/purchase/contracts/util';
import { createPluginServer } from '@marketplace/server/testing';
import { purchaseServer } from '../purchase-server';

const bike = listingMother.build({
  id: 'demo:bike',
  type: 'bike',
  attributes: { gears: 8, frame: 52, serial: 'X-1' },
});
const order = orderMother.build({
  id: 'demo:1',
  status: 'placed',
  buyerId: 'demo:ada',
  sellerId: 'demo:kicks',
  sellerName: 'Kicks & Co',
  addressId: 'demo:quay',
  deliveryMode: 'parcel',
  lines: [
    {
      listingId: bike.id,
      listingName: 'City bike',
      quantity: 1,
      price: { amount: 400, currency: 'EUR' },
    },
  ],
});
const ADA = { name: 'Ada Field', place: 'Eastmere' };

describe('contracts', () => {
  it('has what the order, the address and the catalog say', async () => {
    const { ada, read } = await createServer();

    expect(await read(ada)).toMatchObject({
      side: 'buyer',
      seller: { name: 'Kicks & Co', address: ['Westford'] },
      buyer: { address: ['Quay 4', '1020 Eastmere', 'AT'] },
      items: [
        {
          name: 'City bike',
          facts: [
            { label: 'Gears', value: '8' },
            { label: 'Frame', value: '52 cm' },
          ],
        },
      ],
      terms: { warrantyMonths: 6, returnDays: 30 },
      signatures: [{ side: 'seller' }],
    });
  });

  it('is signed by those it is about, once', async () => {
    const { ada, ben, read } = await createServer();

    await ada.post('/contracts/demo:1/signatures', ADA);
    await ada.post('/contracts/demo:1/signatures', { ...ADA, place: 'Else' });

    expect((await read(ben)).signatures).toMatchObject([
      { side: 'seller' },
      { side: 'buyer', ...ADA },
    ]);
  });

  it('is signed again by both when one of them adds something', async () => {
    const { ada, ben, read } = await createServer();

    await ada.post('/contracts/demo:1/additions', { text: ' With both keys ' });

    expect(await read(ben)).toMatchObject({
      side: 'seller',
      additions: [{ side: 'buyer', text: 'With both keys' }],
      signatures: [],
    });
  });

  it('can’t change once both have signed', async () => {
    const { ada, ben } = await createServer();
    await ada.post('/contracts/demo:1/signatures', ADA);

    const answer = await ben.post('/contracts/demo:1/additions', {
      text: 'Without the basket',
    });

    expect(answer.statusCode).toBe(409);
  });

  it('can’t be signed after the order was called off', async () => {
    const { ada } = await createServer({ ...order, status: 'cancelled' });

    const answer = await ada.post('/contracts/demo:1/signatures', ADA);

    expect(answer.statusCode).toBe(409);
  });

  it('only takes a drawing as a signature', async () => {
    const { ada } = await createServer();

    const answer = await ada.post('/contracts/demo:1/signatures', {
      ...ADA,
      picture: 'https://example.com/track.png',
    });

    expect(answer.statusCode).toBe(400);
  });

  it('isn’t there for anybody else', async () => {
    const { cleo, visitor } = await createServer();

    expect((await cleo.get('/contracts/demo:1')).statusCode).toBe(404);
    expect((await visitor.get('/contracts/demo:1')).statusCode).toBe(401);
  });
});

async function createServer(about = order) {
  const server = await createPluginServer(purchaseServer, {
    items: {
      order: [about],
      listing: [bike],
      seller: [{ id: 'demo:kicks', city: 'Westford' } as { id: string }],
      address: [
        {
          id: 'demo:quay',
          street: 'Quay 4',
          postalCode: '1020',
          city: 'Eastmere',
          country: 'AT',
        } as { id: string },
      ],
    },
    configuration: {
      rules: { 'purchase/contracts': { warrantyMonths: 6 } },
      selling: { limits: { daysToReturn: 30 } },
      catalog: {
        bike: {
          label: 'Bike',
          attributes: [
            { name: 'gears', label: 'Gears', type: 'number', onCard: true },
            {
              name: 'frame',
              label: 'Frame',
              type: 'number',
              unit: 'cm',
              onCard: true,
            },
            { name: 'serial', label: 'Serial number', type: 'text' },
          ],
        },
      },
    },
  });
  const ada = server.signedIn('ada');
  return {
    ada,
    ben: server.signedIn('ben'),
    cleo: server.signedIn('cleo'),
    visitor: server.visitor(),
    read: async (as: typeof ada) =>
      (await as.get('/contracts/demo:1')).json<MyContract>(),
  };
}
