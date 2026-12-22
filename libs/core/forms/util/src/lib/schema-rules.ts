import { FieldTree, SchemaFn, validateTree } from '@angular/forms/signals';
import { FormSchema } from './form-schema';
import { FieldProblem, validate } from './validate';

/**
 * The rules of a schema for a signal form:
 * `form(signal(startingValues(schema)), schemaRules(() => schema))`.
 *
 * @param schema read again whenever it changes, so a form can gain fields
 * @param extra problems from elsewhere, such as the backend
 */
export function schemaRules(
  schema: () => FormSchema,
  extra: () => readonly FieldProblem[] = () => [],
): SchemaFn<Record<string, unknown>> {
  return (path) =>
    validateTree(path, ({ value, fieldTree }) =>
      [...validate(schema(), value()), ...extra()].map((problem) => ({
        ...problem,
        fieldTree: fieldOf(fieldTree, problem.field),
      })),
    );
}

/** One field of a form made from a schema, whose fields TypeScript can't know. */
export function fieldOf<T = unknown>(form: object, name: string): FieldTree<T> {
  return (form as Record<string, FieldTree<T>>)[name];
}
