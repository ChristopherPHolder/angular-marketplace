import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { formSchemaOf } from './form-schema-of';

describe(formSchemaOf, () => {
  it('asks for a choice from the options', () => {
    expect(
      fieldFor({ type: 'single-choice', options: ['Gas'], required: true }),
    ).toMatchObject({
      type: 'choice',
      required: true,
      options: [{ value: 'Gas', label: 'Gas' }],
    });
  });

  it('leaves what a plain input cannot ask to the field itself', () => {
    expect(fieldFor({ type: 'schedule' }).type).toBe('custom');
    expect(
      fieldFor({ type: 'multiple-choice', settings: { own: true } }).type,
    ).toBe('custom');
  });

  it('shows a unit once', () => {
    expect(fieldFor({ type: 'number', unit: 'km' }).unit).toBe('km');
    expect(fieldFor({ type: 'measurement', unit: 'm²' }).unit).toBeUndefined();
  });

  it('asks for paragraphs and percent where the settings say so', () => {
    expect(fieldFor({ settings: { format: 'long' } }).type).toBe('long-text');
    expect(
      fieldFor({ type: 'number', settings: { format: 'percent' } }),
    ).toMatchObject({ type: 'number', unit: '%' });
  });

  it('asks for the lines of a table', () => {
    const settings = { columns: [{ label: 'Day', type: 'date' }], most: 3 };

    expect(fieldFor({ type: 'table', settings })).toMatchObject({
      type: 'rows',
      columns: [{ name: 'day', label: 'Day', type: 'date' }],
      most: 3,
    });
  });

  it('accepts "no" as an answer to a required question', () => {
    expect(fieldFor({ type: 'yes-or-no', required: true })).toMatchObject({
      type: 'yes-no',
      required: false,
    });
  });

  function fieldFor(changes: Partial<AttributeDefinition>) {
    const attribute = { name: 'a', label: 'A', type: 'text', ...changes };
    return formSchemaOf({ label: 'Home', attributes: [attribute] }).fields[0];
  }
});
