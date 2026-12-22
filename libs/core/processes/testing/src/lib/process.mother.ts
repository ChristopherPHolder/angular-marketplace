import { ProcessRun, defineProcess } from '@marketplace/core/processes/util';

/** A short process with everything in it that a test may need. */
export const DEPOSIT_PROCESS = defineProcess({
  name: 'deposit',
  path: ['requested', 'accepted', 'viewing', 'paid'],
  states: {
    requested: {
      label: 'Requested',
      moves: [
        { name: 'accept', label: 'Accept', to: 'accepted', by: 'seller' },
        {
          name: 'decline',
          label: 'Decline',
          to: 'declined',
          by: 'seller',
          isFinal: true,
        },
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

export const processRunMother = {
  /** Went through these states of `DEPOSIT_PROCESS`, a day apart. */
  through(role: 'buyer' | 'seller', ...states: readonly string[]): ProcessRun {
    return {
      id: 'demo:7',
      process: DEPOSIT_PROCESS.name,
      role,
      state: states[states.length - 1] ?? 'requested',
      history: states.map((state, day) => ({
        state,
        at: new Date(Date.UTC(2026, 2, 1 + day)).toISOString(),
      })),
    };
  },
};
