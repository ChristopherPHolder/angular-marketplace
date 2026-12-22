import { FieldSchema } from './form-schema';
import { validate } from './validate';

describe(validate, () => {
  it('asks for what is missing', () => {
    expect(problems({ type: 'text', required: true }, '  ')).toEqual([
      'Fill this in',
    ]);
  });

  it('accepts zero as an answer', () => {
    expect(problems({ type: 'number', required: true }, 0)).toEqual([]);
  });

  it('leaves optional fields alone', () => {
    expect(problems({ type: 'email', min: 5 }, '')).toEqual([]);
  });

  it('says what the lowest number is', () => {
    expect(problems({ type: 'number', min: 10 }, 9)).toEqual([
      'Enter 10 or more',
    ]);
  });

  it('counts the characters of a text', () => {
    expect(problems({ type: 'long-text', max: 5 }, 'Too long')).toEqual([
      'Write at most 5 characters',
    ]);
  });

  it('compares dates', () => {
    expect(problems({ type: 'date', min: '2026-03-09' }, '2026-03-08')).toEqual(
      ['Choose 2026-03-09 or later'],
    );
  });

  it('refuses a link that could run code', () => {
    expect(problems({ type: 'link' }, 'javascript:alert(1)')).toEqual([
      'Write a full address that starts with https://',
    ]);
  });

  it('refuses an option that does not exist', () => {
    const options = [{ value: 'gas', label: 'Gas' }];

    expect(problems({ type: 'choices', options }, ['gas', 'coal'])).toEqual([
      'Choose one of the options',
    ]);
  });

  it('keeps the text to translate next to the message', () => {
    const schema = { fields: [field({ type: 'choices', min: 2 })] };

    expect(validate(schema, { answer: ['a'] })).toEqual([
      expect.objectContaining({
        text: 'Choose {min} or more',
        values: { min: 2 },
      }),
    ]);
  });

  function problems(changes: Partial<FieldSchema>, answer: unknown) {
    return validate({ fields: [field(changes)] }, { answer }).map(
      ({ message }) => message,
    );
  }

  function field(changes: Partial<FieldSchema>): FieldSchema {
    return { name: 'answer', label: 'Answer', type: 'text', ...changes };
  }
});
