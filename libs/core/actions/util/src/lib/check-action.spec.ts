import { ActionDefinition } from './action';
import { ActionSituation, checkAction } from './check-action';

describe(checkAction, () => {
  it('lets a visitor do what anyone may', () => {
    expect(checkAction(action(), visitor())).toBe('ready');
  });

  it('asks a visitor to sign in first', () => {
    expect(checkAction(action({ signedIn: true }), visitor())).toBe('sign-in');
  });

  it('hides what this person may not do', () => {
    const refund = action({ permission: 'order.refund' });

    expect(checkAction(refund, { ...visitor(), isSignedIn: true })).toBe(
      'unavailable',
    );
  });

  it('hides what the market switched off', () => {
    expect(checkAction(action(), { ...visitor(), isOn: () => false })).toBe(
      'unavailable',
    );
  });

  it('hides what does not exist', () => {
    expect(checkAction(undefined, visitor())).toBe('unavailable');
  });

  function action(changes: Partial<ActionDefinition> = {}): ActionDefinition {
    return {
      name: 'bag.add',
      module: 'purchase/bag',
      load: () => Promise.reject(new Error('Not needed')),
      ...changes,
    };
  }

  function visitor(): ActionSituation {
    return { isOn: () => true, isSignedIn: false, can: () => false };
  }
});
