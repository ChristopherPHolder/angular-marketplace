/** What a market can choose about this widget. */
export interface PopularTemplateOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const POPULAR_TEMPLATE_DEFAULTS: PopularTemplateOptions = {
  title: 'A project to copy',
  link: 'Open a project to copy',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readPopularTemplateOptions(
  options: Partial<PopularTemplateOptions> = {},
): PopularTemplateOptions {
  return { ...POPULAR_TEMPLATE_DEFAULTS, ...options };
}
