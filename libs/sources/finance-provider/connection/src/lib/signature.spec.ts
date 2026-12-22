import { signatureOf } from './signature';

describe(signatureOf, () => {
  it('signs like everybody else does', async () => {
    const signature = await signatureOf(
      'key',
      'The quick brown fox jumps over the lazy dog',
    );

    expect(signature).toBe(
      'f7bc83f430538424b13298e6aa6fb143ef4d59a14946175997479dbc2d1a3cd8',
    );
  });

  it('gives another signature for another key', async () => {
    expect(await signatureOf('one', 'text')).not.toBe(
      await signatureOf('two', 'text'),
    );
  });
});
