import {
  ProviderConnection,
  ProviderOptions,
  connectProvider,
} from '@marketplace/core/sources/util';
import { ReviewProviderAccount } from './review-provider-account';
import { ReviewProviderInMemory } from './review-provider-in-memory';

/** Collects reviews and questions, and checks who really bought something. */
export type ReviewProviderConnection =
  ProviderConnection<ReviewProviderAccount>;

/** Reaches the review provider. Once per server is enough. */
export function createReviewProviderConnection(
  options?: ProviderOptions,
): ReviewProviderConnection {
  return connectProvider(
    ReviewProviderAccount,
    ReviewProviderInMemory,
    options,
  );
}
