/** What a market can choose about this widget. */
export interface DefaultTemplateOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const DEFAULT_TEMPLATE_DEFAULTS: DefaultTemplateOptions = {
  title: 'Standard templates',
  count: 2,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readDefaultTemplateOptions(
  options: Partial<DefaultTemplateOptions> = {},
): DefaultTemplateOptions {
  const chosen = { ...DEFAULT_TEMPLATE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
