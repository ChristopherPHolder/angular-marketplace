import { withEmptied } from './with-emptied';

describe(withEmptied, () => {
  it('says which fields were emptied, and keeps the others', () => {
    const changes = { title: 'Runner', limit: 0, terms: undefined };

    expect(JSON.parse(JSON.stringify(withEmptied(changes)))).toEqual({
      title: 'Runner',
      limit: 0,
      terms: null,
    });
  });
});
