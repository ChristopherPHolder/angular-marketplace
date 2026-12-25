import type { Webhook } from './webhook';

/** Names and numbers that lead back into our own network. */
const INSIDE =
  /^(localhost|.*\.(local|localhost|internal)|0\..*|10\..*|127\..*|169\.254\..*|192\.168\..*|172\.(1[6-9]|2\d|3[01])\..*|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\..*|\[.*\])$/i;

/**
 * Whether we would send something there: encrypted, and never to ourselves.
 * The server looks again at where the name really leads before it sends anything.
 */
export function isPublicAddress(address: string): boolean {
  if (!URL.canParse(address)) return false;
  const { protocol, hostname, username, password } = new URL(address);
  return (
    protocol === 'https:' &&
    !username &&
    !password &&
    hostname.includes('.') &&
    !INSIDE.test(hostname)
  );
}

/** Why it can't be like this. */
export function webhookProblem({
  address,
  topics,
}: Webhook): string | undefined {
  if (!isPublicAddress(address))
    return 'The address has to start with https:// and be reachable from outside';
  if (!topics.length) return 'Choose what it should hear about';
  return undefined;
}
