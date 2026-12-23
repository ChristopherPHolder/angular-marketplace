/** What a market can choose about this widget. */
export interface CourseTipOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COURSE_TIP_DEFAULTS: CourseTipOptions = {
  title: 'A course for you',
  link: 'Open a course for you',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCourseTipOptions(
  options: Partial<CourseTipOptions> = {},
): CourseTipOptions {
  return { ...COURSE_TIP_DEFAULTS, ...options };
}
