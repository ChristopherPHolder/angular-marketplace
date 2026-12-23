import type { InstalledAppStatus } from './installed-app-options';

/** One installed app, whichever source it comes from. */
export interface InstalledApp {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: InstalledAppStatus;
  readonly appId: string;
  readonly appName: string;
  readonly installedById: string;
  readonly installedByName: string;
  readonly version: number;
  readonly permissions: readonly string[];
  readonly askedFor: readonly string[];
  readonly settings: Readonly<Record<string, unknown>>;
  readonly requests: number;
  readonly installedAt: string;
  readonly lastUsedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type InstalledAppDraft = Omit<
  InstalledApp,
  | 'id'
  | 'appName'
  | 'installedByName'
  | 'version'
  | 'askedFor'
  | 'requests'
  | 'installedAt'
  | 'lastUsedAt'
  | 'status'
> & {
  /** Without it, a new one starts as `active`. */
  readonly status?: InstalledAppStatus;
};
