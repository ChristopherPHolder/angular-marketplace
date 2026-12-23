/** One line in the studio. */
export interface UnusedPermissionsThing {
  readonly name: string;
  readonly there: boolean;
}

/** What a market can choose about this widget. */
export interface UnusedPermissionsOptions {
  readonly title: string;
  readonly rows: readonly UnusedPermissionsThing[];
}

export const UNUSED_PERMISSIONS_DEFAULTS: UnusedPermissionsOptions = {
  title: 'Permissions in use',
  rows: [
    {
      name: 'View orders',
      there: true,
    },
    {
      name: 'Refund orders',
      there: true,
    },
    {
      name: 'Delete markets',
      there: false,
    },
    {
      name: 'Export people',
      there: false,
    },
    {
      name: 'Edit prices',
      there: true,
    },
  ],
};

/** Fills the gaps. */
export function readUnusedPermissionsOptions(
  options: Partial<UnusedPermissionsOptions> = {},
): UnusedPermissionsOptions {
  return { ...UNUSED_PERMISSIONS_DEFAULTS, ...options };
}
