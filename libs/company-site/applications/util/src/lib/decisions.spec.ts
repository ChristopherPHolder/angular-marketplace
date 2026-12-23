import { emailTo, hiringChoices } from './decisions';

describe(hiringChoices, () => {
  it('leads on, and asks why when it is a no', () => {
    const choices = hiringChoices({ status: 'new' });

    expect(choices.map(({ value, variant }) => [value, variant])).toEqual([
      ['screening', 'primary'],
      ['rejected', 'secondary'],
      ['withdrawn', 'ghost'],
    ]);
    expect(choices.filter(({ reasons }) => reasons)).toMatchObject([
      { value: 'rejected' },
    ]);
  });

  it('lets somebody look again after a no', () => {
    expect(hiringChoices({ status: 'rejected' })).toMatchObject([
      { value: 'screening', label: 'Look at it again' },
    ]);
  });
});

describe(emailTo, () => {
  it('writes an email with the words in it', () => {
    const address = emailTo(
      { email: 'juno@mail.invalid', name: 'Juno Hale' },
      'Bookkeeper & more',
      'Thank you.',
    );

    const { pathname, searchParams } = new URL(address);
    expect(pathname).toBe('juno@mail.invalid');
    expect(searchParams.get('subject')).toBe('Bookkeeper & more');
    expect(searchParams.get('body')).toBe('Juno,\n\nThank you.');
  });
});
