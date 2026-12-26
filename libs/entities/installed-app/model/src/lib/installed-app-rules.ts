import type { InstalledApp } from './installed-app';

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
