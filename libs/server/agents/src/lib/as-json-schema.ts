import { Schema } from 'effect';

/** A schema we check with, the way an agent reads it. */
export function asJsonSchema(described: Schema.Constraint): Schema.Json {
  const { schema, definitions } = Schema.toJsonSchemaDocument(described);
  return (
    Object.keys(definitions).length ? { ...schema, $defs: definitions } : schema
  ) as Schema.Json;
}
