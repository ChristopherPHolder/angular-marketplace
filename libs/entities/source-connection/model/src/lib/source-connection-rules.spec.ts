import type { SourceConnection } from './source-connection';
import {
  canSourceConnectionBecome,
  connectionHealth,
  isSourceConnectionOpen,
  nextSourceConnectionStatuses,
} from './source-connection-rules';

const sourceConnection: SourceConnection = {
  id: 'demo:1',
  status: 'setup',
  name: 'Our shop',
  source: 'commerce-platform',
  marketId: 'demo:1',
  marketName: 'Somebody',
  provides: ['listing'],
  address: 'https://shop.invalid/api',
  schedule: 'live',
  items: 10,
  successRate: 70,
  milliseconds: 40,
};
const create = (changes: Partial<SourceConnection> = {}): SourceConnection => ({
  ...sourceConnection,
  ...changes,
});

describe('the rules of a connected source', () => {
  it('goes from setup only where it may', () => {
    const one = create({ status: 'setup' });

    expect(nextSourceConnectionStatuses(one)).toEqual(['connected', 'off']);
    expect(canSourceConnectionBecome(one, 'connected')).toBe(true);
    expect(canSourceConnectionBecome(one, 'failing')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isSourceConnectionOpen(create({ status: 'setup' }))).toBe(true);
    expect(isSourceConnectionOpen(create({ status: 'connected' }))).toBe(false);
  });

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
