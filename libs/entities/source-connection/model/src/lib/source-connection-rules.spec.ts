import { connectionHealth } from './source-connection-rules';

describe('the rules of a connected source', () => {
  it('judges how well it answers', () => {
    const fine = {
      status: 'connected' as const,
      successRate: 99.5,
      milliseconds: 80,
    };

    expect(connectionHealth(fine)).toBe('good');
    expect(connectionHealth({ ...fine, milliseconds: 1500 })).toBe('slow');
    expect(connectionHealth({ ...fine, successRate: 71 })).toBe('bad');
    expect(connectionHealth({ ...fine, status: 'off' })).toBe('off');
  });
});
