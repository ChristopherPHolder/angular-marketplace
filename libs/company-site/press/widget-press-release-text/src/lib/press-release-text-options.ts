/** What a market can choose about this widget. */
export interface PressReleaseTextOptions {
  /** What stands below every release: who the company is. */
  readonly aboutHeading: string;
  readonly aboutText: string;
}

export const PRESS_RELEASE_TEXT_DEFAULTS: PressReleaseTextOptions = {
  aboutHeading: 'About {company}',
  aboutText:
    '{company} brings together people who have something and people who look for it. Both see what the other pays and what we earn. Ask us for numbers, pictures and people to talk to.',
};

/** Fills the gaps. */
export function readPressReleaseTextOptions(
  options: Partial<PressReleaseTextOptions> = {},
): PressReleaseTextOptions {
  return { ...PRESS_RELEASE_TEXT_DEFAULTS, ...options };
}
