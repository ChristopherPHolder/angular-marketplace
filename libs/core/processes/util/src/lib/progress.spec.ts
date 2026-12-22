import { ProcessRun, defineProcess } from './process';
import { movesFor, progressOf } from './progress';

const OFFER = defineProcess({
  name: 'offer',
  path: ['sent', 'accepted', 'viewing', 'paid'],
  states: {
    sent: {
      label: 'Offer sent',
      moves: [
        { name: 'accept', label: 'Accept', to: 'accepted', by: 'seller' },
        {
          name: 'decline',
          label: 'Decline',
          to: 'declined',
          by: 'seller',
          permission: 'offer.decline',
        },
        { name: 'expire', label: 'Expire', to: 'declined' },
      ],
    },
    accepted: {
      label: 'Accepted',
      moves: [{ name: 'pay', label: 'Pay', to: 'paid', by: 'buyer' }],
    },
    viewing: { label: 'Viewing', module: 'listing/viewings' },
    paid: { label: 'Paid' },
    declined: { label: 'Declined' },
  },
});

describe(defineProcess, () => {
  it('notices a step to nowhere', () => {
    expect(() =>
      defineProcess({ ...OFFER, name: 'broken', path: ['sent', 'gone'] }),
    ).toThrow('broken has no state "gone"');
  });
});

describe(progressOf, () => {
  it('shows what happened and what is still ahead', () => {
    expect(readSteps(run('sent', 'accepted'))).toEqual([
      'Offer sent: done',
      'Accepted: current',
      'Viewing: ahead',
      'Paid: ahead',
    ]);
  });

  it('leaves out steps this market switched off', () => {
    expect(readSteps(run('sent'), () => false)).toEqual([
      'Offer sent: current',
      'Accepted: ahead',
      'Paid: ahead',
    ]);
  });

  it('ends when it was declined', () => {
    expect(readSteps(run('sent', 'declined'))).toEqual([
      'Offer sent: done',
      'Declined: done',
    ]);
  });

  function readSteps(run: ProcessRun, isOn?: () => boolean) {
    return progressOf(OFFER, run, isOn).map(
      ({ label, status }) => `${label}: ${status}`,
    );
  }
});

describe(movesFor, () => {
  it('offers each person only what is up to them', () => {
    expect(readMoves({ ...run('sent'), role: 'buyer' })).toEqual([]);
    expect(readMoves({ ...run('sent'), role: 'seller' })).toEqual(['accept']);
  });

  it('offers more to who has the permission', () => {
    const seller = { ...run('sent'), role: 'seller' };

    expect(readMoves(seller, () => true)).toEqual(['accept', 'decline']);
  });

  it('offers nothing after it expired', () => {
    const late = { ...run('sent'), role: 'seller', expiresAt: '2026-03-01' };

    expect(readMoves(late)).toEqual([]);
  });

  function readMoves(run: ProcessRun, can = () => false) {
    return movesFor(OFFER, run, can, new Date('2026-03-09')).map(
      ({ name }) => name,
    );
  }
});

function run(...states: readonly string[]): ProcessRun {
  return {
    id: 'demo:7',
    process: 'offer',
    role: 'buyer',
    state: states[states.length - 1],
    history: states.map((state) => ({ state, at: '2026-03-01T12:00:00Z' })),
  };
}
