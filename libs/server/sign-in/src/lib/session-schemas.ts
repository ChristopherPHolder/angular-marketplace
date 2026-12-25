/** What goes in and out of the routes below `/session`. */

/** Only these reach the browser, whatever a source adds to a person. */
export const user = {
  type: ['object', 'null'],
  required: ['id', 'name', 'permissions'],
  properties: {
    id: { type: 'string' },
    name: { type: 'string' },
    organization: { type: 'string' },
    permissions: { type: 'array', items: { type: 'string' } },
  },
} as const;

/** Signed in, or one question left. */
export const admitted = {
  201: user,
  202: {
    type: 'object',
    required: ['needs'],
    properties: { needs: { const: 'code' } },
  },
} as const;

export const sentCode = {
  type: 'object',
  properties: { code: { type: 'string' } },
} as const;

export const email = {
  type: 'string',
  minLength: 3,
  maxLength: 200,
  pattern: '@',
} as const;
/** Whatever it was when they chose it. */
export const password = {
  type: 'string',
  minLength: 1,
  maxLength: 200,
} as const;
/** Long beats complicated. */
export const newPassword = { ...password, minLength: 10 } as const;
export const code = { type: 'string', minLength: 6, maxLength: 20 } as const;

/** A small body in which everything is needed, apart from what comes second. */
export const bodyOf = (
  properties: Readonly<Record<string, object>>,
  optional: Readonly<Record<string, object>> = {},
) => ({
  type: 'object',
  required: Object.keys(properties),
  additionalProperties: false,
  properties: { ...properties, ...optional },
});

/** Nobody needs more to say who they are. */
export const SMALL = 4 * 1024;
