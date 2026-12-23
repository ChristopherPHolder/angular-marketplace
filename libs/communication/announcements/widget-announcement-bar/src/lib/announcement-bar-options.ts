/** What a market can choose about this widget. */
export interface AnnouncementBarOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const ANNOUNCEMENT_BAR_DEFAULTS: AnnouncementBarOptions = {
  title: 'Good to know',
  text: 'We have new ways to pay. Have a look.',
  link: 'All news',
  path: 'communication/announcements',
  canClose: true,
};

/** Fills the gaps. */
export function readAnnouncementBarOptions(
  options: Partial<AnnouncementBarOptions> = {},
): AnnouncementBarOptions {
  return { ...ANNOUNCEMENT_BAR_DEFAULTS, ...options };
}
