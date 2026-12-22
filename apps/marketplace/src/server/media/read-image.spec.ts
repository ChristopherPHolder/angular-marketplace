// @vitest-environment node
import { readImage } from './read-image';

describe(readImage, () => {
  it.each([
    ['image/png', png(640, 480)],
    ['image/jpeg', jpeg(640, 480)],
    ['image/webp', webp(640, 480)],
    ['image/avif', avif(640, 480)],
  ])('reads the size of %s', (type, file) => {
    expect(readImage(file)).toEqual({ type, width: 640, height: 480 });
  });

  it('is not fooled by something else', () => {
    const page = Buffer.from('<svg onload="alert(1)"/>'.padEnd(200));

    expect(readImage(page)).toBeUndefined();
    expect(readImage(Buffer.alloc(0))).toBeUndefined();
  });

  it('does not take a file that stops half way, or a picture of nothing', () => {
    expect(readImage(png(640, 480).subarray(0, 18))).toBeUndefined();
    expect(readImage(png(0, 480))).toBeUndefined();
  });
});

/** Only the first bytes of a file, which is where its size is. */
function png(width: number, height: number): Buffer {
  const file = Buffer.alloc(24);
  file.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
  file.writeUInt32BE(width, 16);
  file.writeUInt32BE(height, 20);
  return file;
}

/** A comment comes first, as cameras like to do. */
function jpeg(width: number, height: number): Buffer {
  const start = Buffer.from([0xff, 0xd8]);
  const comment = Buffer.from([0xff, 0xfe, 0, 4, 1, 2]);
  const frame = Buffer.from([0xff, 0xc0, 0, 11, 8, 0, 0, 0, 0]);
  frame.writeUInt16BE(height, 5);
  frame.writeUInt16BE(width, 7);
  return Buffer.concat([start, comment, frame]);
}

function webp(width: number, height: number): Buffer {
  const file = Buffer.alloc(30);
  file.write('RIFF', 0, 'latin1');
  file.write('WEBPVP8X', 8, 'latin1');
  file.writeUIntLE(width - 1, 24, 3);
  file.writeUIntLE(height - 1, 27, 3);
  return file;
}

function avif(width: number, height: number): Buffer {
  const file = Buffer.alloc(40);
  file.write('ftypavif', 4, 'latin1');
  file.write('ispe', 20, 'latin1');
  file.writeUInt32BE(width, 28);
  file.writeUInt32BE(height, 32);
  return file;
}
