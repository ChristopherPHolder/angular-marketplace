import type { App } from './app';
import type { AppStatus } from './app-options';

/** What to call one, in a list or a page title. */
export function appTitle(app: App): string {
  return app.name;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<Record<AppStatus, readonly AppStatus[]>> = {
  draft: ['review'],
  review: ['live', 'rejected', 'draft'],
  live: ['paused'],
  rejected: ['review', 'draft'],
  paused: ['live'],
};

const OPEN: readonly AppStatus[] = ['draft', 'review', 'rejected'];

export function nextAppStatuses({
  status,
}: Pick<App, 'status'>): readonly AppStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canAppBecome(
  { status }: Pick<App, 'status'>,
  next: AppStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isAppOpen({ status }: Pick<App, 'status'>): boolean {
  return OPEN.includes(status);
}

/** What a new version may do that nobody agreed to yet. */
export function permissionsAdded(
  wanted: readonly string[],
  agreed: readonly string[],
): readonly string[] {
  return wanted.filter((permission) => !agreed.includes(permission));
}

const isAddress = (text: string | undefined) =>
  !!text && /^https:\/\/[^\s/]+\.[^\s]+$/.test(text);

/** Why it can't be like this. While somebody works on it, nearly everything may be missing. */
export function appProblem({
  status,
  permissions,
  privacyAddress,
  website,
  pricing,
  price,
}: App): string | undefined {
  if (website && !isAddress(website))
    return 'The website has to start with https://';
  if (status === 'draft' || status === 'rejected') return undefined;
  if (permissions.length && !isAddress(privacyAddress))
    return 'An app that reads data needs a privacy notice';
  if (pricing !== 'free' && !price?.amount) return 'Say what it costs';
  return undefined;
}
