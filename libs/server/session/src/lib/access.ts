import { Context, Effect } from 'effect';
import { Visitor, allowedTo, can, confirmed, signedIn } from './visitor';

/**
 * Who may use an endpoint. It is checked before anybody reads what was sent:
 *
 * ```ts
 * HttpApiEndpoint.get('all', '/', { … }).annotate(Access, onlyWith('selling.orders.view'))
 * ```
 */
export type AccessRule =
  | { readonly needs: 'nothing' }
  | { readonly needs: 'session' }
  | { readonly needs: 'confirmation' }
  | {
      readonly needs: 'permission';
      /** One of them is enough. */
      readonly oneOf: readonly string[];
    };

export const Access = Context.Reference<AccessRule>(
  'marketplace/server/session/Access',
  { defaultValue: () => ({ needs: 'nothing' }) },
);

export const whenSignedIn: AccessRule = { needs: 'session' };
export const whenConfirmed: AccessRule = { needs: 'confirmation' };
export const onlyWith = (...oneOf: readonly string[]): AccessRule => ({
  needs: 'permission',
  oneOf,
});

export const checkAccess = Effect.fnUntraced(function* (rule: AccessRule) {
  switch (rule.needs) {
    case 'session':
      return void (yield* signedIn);
    case 'confirmation':
      return void (yield* confirmed);
    case 'permission':
      return void (yield* allowedTo(...rule.oneOf));
    case 'nothing':
      return;
  }
});

/** The same as a question, for a list of what somebody may do. */
export const passes = (rule: AccessRule, visitor: Visitor): boolean =>
  rule.needs === 'permission'
    ? rule.oneOf.some((one) => can(visitor, one))
    : rule.needs === 'nothing' || visitor.user !== undefined;
