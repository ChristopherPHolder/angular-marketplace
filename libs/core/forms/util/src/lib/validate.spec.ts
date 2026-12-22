import { FieldSchema } from './form-schema';
import { validate, validateField } from './validate';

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

  describe('of a group', () => {
    const passengers: FieldSchema = {
      name: 'passengers',
      label: 'Passengers',
      type: 'group',
      least: 1,
      most: 2,
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'born', label: 'Born', type: 'date' },
      ],
    };
    const check = (value: unknown) =>
      validate({ fields: [passengers] }, { passengers: value }).map(
        ({ field, message }) => `${field}: ${message}`,
      );

    it('says which one is wrong', () => {
      expect(
        check([
          { name: 'Ida', born: '' },
          { name: '', born: '' },
        ]),
      ).toEqual(['passengers.1.name: Fill this in']);
    });

    it('wants neither too few nor too many', () => {
      const one = { name: 'Ida', born: '' };

      expect(check([])).toEqual(['passengers: Add 1 or more']);
      expect(check([one, one, one])).toEqual([
        'passengers: Keep to 2 or fewer',
      ]);
    });
  });

  describe('of lines', () => {
    const services: FieldSchema = {
      name: 'services',
      label: 'Services',
      type: 'rows',
      most: 2,
      columns: [
        { name: 'day', label: 'Day', type: 'date', required: true },
        { name: 'work', label: 'Work', type: 'text' },
        { name: 'distance', label: 'Distance', type: 'number' },
        {
          name: 'place',
          label: 'Place',
          type: 'text',
          options: [{ value: 'garage', label: 'Garage' }],
        },
        { name: 'paid', label: 'Paid', type: 'yes-no', required: true },
      ],
    };

    it.each([
      ['| Oil | 12', 'Something is missing in line 2'],
      ['Monday | Oil | 12', 'Choose a date in line 2'],
      ['2024-03-01 | Oil | far', 'Enter a number in line 2'],
      ['2024-03-01 | Oil | 12 | home', 'Choose one of the options in line 2'],
    ])('says in which line something is wrong: %s', (row, message) => {
      const rows = ['2024-01-15 | |', row];

      expect(validateField(services, rows)?.message).toBe(message);
    });

    it('takes lines that are filled in, ticked or not', () => {
      const rows = ['2024-01-15 | Oil | 12 | garage | yes', '2024-03-01'];

      expect(validateField(services, rows)).toBeUndefined();
    });

    it('refuses more lines than there is room for', () => {
      const rows = ['2024-01-15', '2024-02-15', '2024-03-15'];

      expect(validateField(services, rows)?.message).toBe(
        'Keep to 2 lines or fewer',
      );
    });

    it('takes no lines as no answer', () => {
      expect(validateField(services, [])).toBeUndefined();
      expect(validateField({ ...services, required: true }, [])?.kind).toBe(
        'required',
      );
    });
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
