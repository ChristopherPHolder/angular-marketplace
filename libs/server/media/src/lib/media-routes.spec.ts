// @vitest-environment node
import { createMarketServer } from '@marketplace/server/testing';
import { fileRoutes, uploadRoutes } from './media-routes';
import { MediaStore } from './media-store';

const createTestServer = () =>
  createMarketServer(
    async (app) => {
      const store = new MediaStore();
      await app.register(fileRoutes, { prefix: '/files', store });
      await app.register(uploadRoutes, { prefix: '/uploads', store });
    },
    { prefix: '/media' },
  );

const SHOE = { name: 'shoe.png', type: 'image/png', size: 100 };

describe('media', () => {
  it('takes a picture and shows it to everybody', async () => {
    const server = await createTestServer();
    const ada = await server.signedIn('ada');
    const { id, url } = (await ada.post('/api/media/uploads', SHOE)).json();
    await ada.ask({
      method: 'PUT',
      url,
      payload: png(),
      headers: { 'content-type': 'image/png' },
    });

    const picture = (await ada.post(`/api/media/uploads/${id}/finish`)).json();
    const shown = await server.visitor().get(picture.src);

    expect(picture).toEqual({ src: url, alt: '', width: 2, height: 3 });
    expect(shown.rawPayload).toEqual(png());
    expect(shown.headers).toMatchObject({
      'content-type': 'image/png',
      'content-security-policy': "default-src 'none'; sandbox",
      'cache-control': expect.stringContaining('immutable'),
    });
  });

  it('is for people who are signed in, and for images', async () => {
    const server = await createTestServer();
    const ada = await server.signedIn('ada');
    const visitor = server.visitor();

    const refused = await visitor.post('/api/media/uploads', SHOE);
    const script = await ada.post('/api/media/uploads', {
      ...SHOE,
      type: 'text/html',
    });

    expect([refused.statusCode, script.statusCode]).toEqual([401, 422]);
  });

  it('looks into the file, whatever its name says', async () => {
    const ada = await (await createTestServer()).signedIn('ada');
    const { url } = (await ada.post('/api/media/uploads', SHOE)).json();

    const { statusCode } = await ada.ask({
      method: 'PUT',
      url,
      payload: Buffer.from('<script>alert(1)</script>'),
      headers: { 'content-type': 'image/png' },
    });

    expect(statusCode).toBe(422);
  });

  function png(): Buffer {
    const file = Buffer.alloc(100);
    file.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
    file.writeUInt32BE(2, 16);
    file.writeUInt32BE(3, 20);
    return file;
  }
});
