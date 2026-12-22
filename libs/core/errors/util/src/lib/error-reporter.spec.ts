import { messageOf } from './error-reporter';

describe(messageOf, () => {
  it('reads the message of an error', () => {
    expect(messageOf(new Error('No connection'))).toBe('No connection');
  });

  it('accepts a thrown text', () => {
    expect(messageOf('No connection')).toBe('No connection');
  });

  it('has an answer for anything else', () => {
    expect(messageOf({ code: 7 })).toBe('Unknown error');
  });
});
