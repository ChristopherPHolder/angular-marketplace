/** What a market can choose about this widget. */
export interface ReleaseNoticeOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const RELEASE_NOTICE_DEFAULTS: ReleaseNoticeOptions = {
  title: 'New release',
  text: 'A new version of the platform is out. See what changed.',
  link: 'Read what changed',
  path: 'platform/releases',
  canClose: true,
};

/** Fills the gaps. */
export function readReleaseNoticeOptions(
  options: Partial<ReleaseNoticeOptions> = {},
): ReleaseNoticeOptions {
  return { ...RELEASE_NOTICE_DEFAULTS, ...options };
}
