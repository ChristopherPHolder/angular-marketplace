/**
 * One file per kind of product: what is different about it, as configuration.
 * No component knows a kind. A market takes the ones it sells:
 *
 * ```ts
 * catalog: { shoe, ticket: { ...ticket, label: 'Concert tickets' } },
 * ```
 *
 * What made-up listings say in these fields is in `lib/examples` of
 * `@marketplace/sources/made-up/world`.
 */
export * from './lib/parts';
export { shoe } from './lib/shoe';
export { ticket } from './lib/ticket';
export { tractor } from './lib/tractor';
