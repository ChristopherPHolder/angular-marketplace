// @vitest-environment node
import { MediaStore } from './media-store';

describe(MediaStore, () => {
  it('shows a picture once its upload is finished', () => {
    const store = new MediaStore();
    const { id } = store.prepare('ada', request());
    store.receive(id, png());
    expect(store.find(id)).toBeUndefined();

    const picture = store.finish('ada', id);

    expect(picture).toMatchObject({ width: 2, height: 3 });
    expect(store.find(id)?.type).toBe('image/png');
  });

  it('finishes only what somebody started themselves', () => {
    const store = new MediaStore();
    const { id } = store.prepare('ada', request());
    store.receive(id, png());

    expect(() => store.finish('ben', id)).toThrow('Start the upload again');
  });

  it('takes one file for a ticket, no larger than announced', () => {
    const store = new MediaStore();
    const { id } = store.prepare('ada', request());
    expect(() => store.receive(id, png(500))).toThrow("isn't an image");

    store.receive(id, png());

    expect(() => store.receive(id, png())).toThrow('Start the upload again');
  });

  it('forgets a ticket after ten minutes', () => {
    let now = 0;
    const store = new MediaStore(1000, () => now);
    const { id } = store.prepare('ada', request());

    now += 10 * 60 * 1000;

    expect(() => store.receive(id, png())).toThrow('Start the upload again');
  });

  it('lets go of the oldest when it is full', () => {
    const store = new MediaStore(250);

    const [first, second, third] = [1, 2, 3].map(() => {
      const { id } = store.prepare('ada', request());
      store.receive(id, png());
      store.finish('ada', id);
      return id;
    });

    expect(store.find(first)).toBeUndefined();
    expect(store.find(second)).toBeDefined();
    expect(store.find(third)).toBeDefined();
  });

  const request = () => ({ name: 'shoe.png', type: 'image/png', size: 100 });

  /** Two by three pixels, or at least it says so. */
  function png(size = 100): Buffer {
    const file = Buffer.alloc(size);
    file.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
    file.writeUInt32BE(2, 16);
    file.writeUInt32BE(3, 20);
    return file;
  }
});
