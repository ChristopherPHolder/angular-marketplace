import { Context } from 'effect';

/**
 * What the middleware in front of an endpoint should know about it. An endpoint
 * says so itself: `endpoint.annotate(BodyLimit, 512 * KB)`.
 */

export const KB = 1024;

/** The most bytes it reads. Whoever sends more hears that it is too much. */
export const BodyLimit = Context.Reference<number>(
  'marketplace/server/http/BodyLimit',
  { defaultValue: () => 1024 * KB },
);

/** For what can't repeat the token, and says why it doesn't need to. */
export const WithoutToken = Context.Reference<boolean>(
  'marketplace/server/http/WithoutToken',
  { defaultValue: () => false },
);

/** What an endpoint says about itself, or what holds for all the others. */
export const ruleOf = <Rule>(
  { annotations }: { readonly annotations: Context.Context<never> },
  rule: Context.Reference<Rule>,
): Rule => Context.get(annotations, rule);
