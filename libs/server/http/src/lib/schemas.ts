/** JSON schemas that more than one route needs. */

export type Body = Readonly<Record<string, unknown>>;

/**
 * Anything a form can send, but not without end: what comes in here is stored
 * and written again, and a hundred thousand brackets would break both.
 */
function openValue(depth: number): object {
  return {
    type: ['string', 'number', 'boolean', 'null', ...(depth ? DEEPER : [])],
    maxLength: 10_000,
    ...(depth && {
      maxProperties: 100,
      maxItems: 100,
      additionalProperties: openValue(depth - 1),
      items: openValue(depth - 1),
    }),
  };
}
const DEEPER = ['object', 'array'];

/** Fields only the thing itself knows. What they mean is up to the source. */
export const openObject = {
  type: 'object',
  maxProperties: 100,
  // As deep as a condition in a step of a workflow, with a little room.
  additionalProperties: openValue(7),
} as const;

/**
 * An answer with fields we don't list here. Without `additionalProperties`
 * they would be dropped without a word.
 */
export const anyObject = {
  type: 'object',
  additionalProperties: true,
} as const;

export const item = {
  type: 'object',
  required: ['id'],
  properties: { id: { type: 'string' } },
  additionalProperties: true,
} as const;

export const pageOf = (items: object) => ({
  type: 'object',
  required: ['items', 'total', 'page', 'pageSize'],
  properties: {
    items: { type: 'array', items },
    total: { type: 'integer' },
    page: { type: 'integer' },
    pageSize: { type: 'integer' },
  },
});

/** Lists of more than one thing: a page of them, and whatever they filter by. */
export const listQuery = {
  type: 'object',
  properties: {
    text: { type: 'string', maxLength: 200 },
    sort: { type: 'string', maxLength: 60 },
    page: { type: 'integer', minimum: 1, maximum: 100_000 },
    pageSize: { type: 'integer', minimum: 1, maximum: 100 },
  },
  additionalProperties: { type: 'string', maxLength: 2000 },
} as const;

export const nothing = { type: 'null', description: 'Done' } as const;

/** `demo:12` */
export const sourceId = {
  type: 'string',
  maxLength: 200,
  pattern: '^[a-z][a-z0-9-]*:.+$',
} as const;
