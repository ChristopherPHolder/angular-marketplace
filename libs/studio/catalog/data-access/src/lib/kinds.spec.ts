import { Kind, attributeUses, freeName } from './kinds';

const size = { name: 'size', label: 'Size', type: 'size', options: ['41'] };
const kind = (name: string, ...attributes: Kind['attributes']): Kind => ({
  name,
  label: name,
  attributes,
});

describe(freeName, () => {
  it('counts on when somebody had the same idea', () => {
    expect(freeName('Shoe size', ['weight'])).toBe('shoe-size');
    expect(freeName('Shoe size', ['shoe-size', 'shoe-size-2'])).toBe(
      'shoe-size-3',
    );
  });

  it('finds one for words an address can’t have', () => {
    expect(freeName('???', [])).toBe('other');
  });
});

describe(attributeUses, () => {
  it('says what kinds don’t agree on', () => {
    const [use] = attributeUses([
      kind('shoe', { ...size, required: true }),
      kind('shirt', { ...size, options: ['M', 'L'], onCard: false }),
    ]);

    expect(use.askedBy.map((one) => one.kind.name)).toEqual(['shoe', 'shirt']);
    expect(use.differences).toEqual(['options', 'required']);
  });

  it('has nothing to say about one that is the same', () => {
    const [use] = attributeUses([kind('shoe', size), kind('sandal', size)]);

    expect(use.differences).toEqual([]);
  });
});
