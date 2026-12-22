import { mergeConfiguration } from '@marketplace/core/configuration/util';
import { createDemoConnection } from '@marketplace/sources/demo/connection';
import { fixedClock } from '@marketplace/toolkit/testing';
import { createDemoMediaSource } from './create-demo-media-source';

const pier = {
  market: 'harbour',
  name: 'pier.jpg',
  type: 'image/jpeg',
  size: 5_000,
};
const file = {
  type: 'image/jpeg',
  size: 5_000,
  src: '/media/pier.jpg',
  width: 800,
  height: 600,
};

describe(createDemoMediaSource, () => {
  it('turns what arrived into a picture', async () => {
    const { source } = setup();

    const { id, url } = await source.prepareUpload(pier);
    source.arrived(id, file);

    expect(url).toBe(`/api/media/uploads/${id}`);
    expect(await source.finishUpload(id)).toEqual({
      src: '/media/pier.jpg',
      width: 800,
      height: 600,
      alt: '',
    });
  });

  it('refuses a kind of file nobody can look at', async () => {
    const program = {
      ...pier,
      name: 'pier.exe',
      type: 'application/x-msdownload',
    };

    await expect(setup().source.prepareUpload(program)).rejects.toMatchObject({
      status: 422,
      message: 'pier.exe is not a kind of file we can use',
    });
  });

  it('refuses something else than what was announced', async () => {
    const { source } = setup();
    const { id } = await source.prepareUpload(pier);

    source.arrived(id, { ...file, size: 900_000 });

    await expect(source.finishUpload(id)).rejects.toMatchObject({
      status: 422,
    });
  });

  it('only waits for a short time', async () => {
    const { source, clock } = setup();
    const { id } = await source.prepareUpload(pier);
    await expect(source.finishUpload(id)).rejects.toMatchObject({
      status: 409,
    });

    clock.advance({ minutes: 16 });

    expect(() => source.arrived(id, file)).toThrow(
      'only open for a short time',
    );
  });

  it('forgets what was removed', async () => {
    const { source } = setup();
    const { id } = await source.prepareUpload(pier);

    await source.remove(id);

    await expect(source.finishUpload(id)).rejects.toMatchObject({
      status: 404,
    });
  });
});

function setup() {
  const clock = fixedClock();
  const harbour = mergeConfiguration({ market: 'harbour' });
  return {
    clock,
    source: createDemoMediaSource(
      harbour,
      createDemoConnection({ now: clock.now }),
    ),
  };
}
