import type { InstalledApp } from './installed-app';
import type { InstalledAppStatus } from './installed-app-options';

/** What to call one, in a list or a page title. */
export function installedAppTitle(installedApp: InstalledApp): string {
  return installedApp.appName;
}

/** What may come after what. Whoever keeps it checks this again. */
const NEXT: Readonly<
  Record<InstalledAppStatus, readonly InstalledAppStatus[]>
> = {
  active: ['paused', 'asks', 'removed'],
  asks: ['active', 'paused', 'removed'],
  paused: ['active', 'removed'],
  removed: [],
};

const OPEN: readonly InstalledAppStatus[] = ['asks'];

export function nextInstalledAppStatuses({
  status,
}: Pick<InstalledApp, 'status'>): readonly InstalledAppStatus[] {
  return NEXT[status];
}

/** Staying the same is always fine. */
export function canInstalledAppBecome(
  { status }: Pick<InstalledApp, 'status'>,
  next: InstalledAppStatus,
): boolean {
  return status === next || NEXT[status].includes(next);
}

/** Whether somebody still has to do something, or something still happens by itself. */
export function isInstalledAppOpen({
  status,
}: Pick<InstalledApp, 'status'>): boolean {
  return OPEN.includes(status);
}

/** Only what somebody agreed to, and only while it is switched on. */
export function mayInstalledApp(
  { status, permissions }: Pick<InstalledApp, 'status' | 'permissions'>,
  permission: string,
): boolean {
  return (
    (status === 'active' || status === 'asks') &&
    permissions.includes(permission)
  );
}
