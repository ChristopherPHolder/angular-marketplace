export interface ImageFacts {
  readonly type: string;
  readonly width: number;
  readonly height: number;
}

/**
 * What a file really is, from its own first bytes: a name and a type are easy
 * to make up. Nothing for anything but the four kinds of image we take.
 */
export function readImage(file: Buffer): ImageFacts | undefined {
  try {
    const facts =
      readPng(file) ?? readJpeg(file) ?? readWebp(file) ?? readAvif(file);
    return facts && facts.width > 0 && facts.height > 0 ? facts : undefined;
  } catch (error) {
    // Reading past the end: it stops where the sizes should have been.
    if (error instanceof RangeError) return undefined;
    throw error;
  }
}

function readPng(file: Buffer): ImageFacts | undefined {
  if (file.toString('latin1', 0, 8) !== '\x89PNG\r\n\x1a\n') return undefined;
  return {
    type: 'image/png',
    width: file.readUInt32BE(16),
    height: file.readUInt32BE(20),
  };
}

/** A list of blocks. The one that starts a picture has its size. */
function readJpeg(file: Buffer): ImageFacts | undefined {
  if (file.readUInt16BE(0) !== 0xffd8) return undefined;
  let at = 2;
  while (at < file.length) {
    if (file[at] !== 0xff) return undefined;
    const kind = file.readUInt8(at + 1);
    const isStart =
      kind >= 0xc0 && kind <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(kind);
    if (isStart) {
      return {
        type: 'image/jpeg',
        height: file.readUInt16BE(at + 5),
        width: file.readUInt16BE(at + 7),
      };
    }
    at += 2 + file.readUInt16BE(at + 2);
  }
  return undefined;
}

function readWebp(file: Buffer): ImageFacts | undefined {
  if (file.toString('latin1', 8, 12) !== 'WEBP') return undefined;
  const type = 'image/webp';
  switch (file.toString('latin1', 12, 16)) {
    case 'VP8 ':
      return {
        type,
        width: file.readUInt16LE(26) & 0x3fff,
        height: file.readUInt16LE(28) & 0x3fff,
      };
    case 'VP8L': {
      const bits = file.readUInt32LE(21);
      return {
        type,
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
      };
    }
    case 'VP8X':
      return {
        type,
        width: file.readUIntLE(24, 3) + 1,
        height: file.readUIntLE(27, 3) + 1,
      };
    default:
      return undefined;
  }
}

function readAvif(file: Buffer): ImageFacts | undefined {
  if (file.toString('latin1', 4, 12) !== 'ftypavif') return undefined;
  const sizes = file.indexOf('ispe');
  if (sizes < 0) return undefined;
  return {
    type: 'image/avif',
    width: file.readUInt32BE(sizes + 8),
    height: file.readUInt32BE(sizes + 12),
  };
}
