import { FieldTree, SchemaFn, validateTree } from '@angular/forms/signals';
import { FormSchema, FormValues } from './form-schema';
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

/**
 * One field of a form made from a schema, whose fields TypeScript can't know.
 * @param name of a field, or the way to one in a group: `passengers.1.name`
 */
export function fieldOf<T = unknown>(form: object, name: string): FieldTree<T> {
  return stepsTo(form, name).reduce<object>(
    (inside, step) => (inside as Record<string, object>)[step],
    form,
  ) as FieldTree<T>;
}

/** What was answered there. */
export function answerTo(values: FormValues, name: string): unknown {
  return stepsTo(values, name).reduce<unknown>(
    (inside, step) => (inside as FormValues | undefined)?.[step],
    values,
  );
}

/** A name can have a dot itself. Then it is there as it is. */
function stepsTo(inside: object, name: string): readonly string[] {
  return name in inside ? [name] : name.split('.');
}
