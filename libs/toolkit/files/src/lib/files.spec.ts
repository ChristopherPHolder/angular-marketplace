import {
  extensionOf,
  formatFileSize,
  isAccepted,
  kindOf,
  typeOf,
} from './files';

describe(formatFileSize, () => {
  it.each([
    [0, '0 bytes'],
    [1, '1 byte'],
    [2_449_000, '2.4 MB'],
    [999_990, '1 MB'],
    [5_000_000_000_000, '5,000 GB'],
  ])('writes %d as %s', (bytes, text) => {
    expect(formatFileSize(bytes)).toBe(text);
  });

  it('follows the language', () => {
    expect(formatFileSize(2_400_000, 'de')).toBe('2,4 MB');
  });
});

describe(extensionOf, () => {
  it('finds only real extensions', () => {
    expect(extensionOf('photos.2026/Chair.JPG')).toBe('jpg');
    expect(extensionOf('.env')).toBe('');
    expect(extensionOf('photos.2026/README')).toBe('');
  });
});

describe(typeOf, () => {
  it('knows photos the browser does not', () => {
    expect(typeOf({ name: 'IMG_1.HEIC', type: '' })).toBe('image/heic');
    expect(kindOf({ name: 'IMG_1.HEIC', type: '' })).toBe('image');
    expect(kindOf({ name: 'invoice.pdf', type: '' })).toBe('document');
    expect(kindOf({ name: 'data.bin', type: '' })).toBe('other');
  });
});

describe(isAccepted, () => {
  it('checks a dropped file like a file picker does', () => {
    const accept = 'image/*, .pdf';

    expect(isAccepted({ name: 'a.png', type: 'image/png' }, accept)).toBe(true);
    expect(isAccepted({ name: 'a.PDF', type: '' }, accept)).toBe(true);
    expect(isAccepted({ name: 'a.mp4', type: 'video/mp4' }, accept)).toBe(
      false,
    );
  });

  it('accepts everything without rules', () => {
    expect(isAccepted({ name: 'a.bin', type: '' }, '')).toBe(true);
  });
});
