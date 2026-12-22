import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { FormSchema, startingValues } from './form-schema';
import { fieldOf, schemaRules } from './schema-rules';
import { serverProblem } from './validate';

describe(schemaRules, () => {
  it('puts each problem on its own field', () => {
    const { fields } = createForm();

    expect(fieldOf(fields, 'name')().errors()).toEqual([
      expect.objectContaining({ message: 'Fill this in' }),
    ]);
    expect(fieldOf(fields, 'rooms')().errors()).toEqual([]);
  });

  it('follows the answers', () => {
    const { fields, model } = createForm();

    model.set({ name: 'Harbour loft', rooms: 0 });

    expect(
      fields()
        .errorSummary()
        .map(({ message }) => message),
    ).toEqual(['Enter 1 or more']);
  });

  it('adds what the backend found', () => {
    const { fields, found } = createForm();

    found.set([serverProblem('rooms', 'No home has this many')]);

    expect(fieldOf(fields, 'rooms')().errors()).toEqual([
      expect.objectContaining({ kind: 'server' }),
    ]);
  });

  function createForm() {
    const schema: FormSchema = {
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'rooms', label: 'Rooms', type: 'number', min: 1 },
      ],
    };
    const model = signal(startingValues(schema));
    const found = signal([] as ReturnType<typeof serverProblem>[]);
    const fields = TestBed.runInInjectionContext(() =>
      form(
        model,
        schemaRules(() => schema, found),
      ),
    );
    return { fields, model, found };
  }
});
