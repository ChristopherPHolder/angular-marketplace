// @vitest-environment node
import { listedTexts, textsIn } from './used-texts';

describe(textsIn, () => {
  it.each([
    [`{{ 'Add to bag' | text }}`, ['Add to bag']],
    [`{{ "Don't save" | text }}`, ["Don't save"]],
    [`[label]="'{count} reviews' | text: { count }"`, ['{count} reviews']],
    [`{{ (isNew() ? 'New' : 'Used') | text }}`, ['New', 'Used']],
    [`{{ (state() === 'open' ? 'Open' : 'Shut') | text }}`, ['Open', 'Shut']],
    [
      `this.texts.text(one ? '1 day' : '{n} days', { n })`,
      ['1 day', '{n} days'],
    ],
    [
      `this.texts.text('It\\'s, well, here', { a: 'No' })`,
      ["It's, well, here"],
    ],
    [`{ name: 'size', label: 'Shoe size', icon: 'ruler' }`, ['Shoe size']],
    [`heading('Its class'), text('More', 'Title')`, ['Its class', 'More']],
    [`text('made-of', 'Field'), text('', 'Name')`, []],
    [
      `<core-page-heading heading="Your bag" intro="Still\n  there" />`,
      ['Your bag', 'Still there'],
    ],
    [`<ds-card [heading]="title()" />`, []],
    [`{ title: 'home' }`, []],
    [`// 'Not this' | text`, []],
    [`{ title: answers.text('title') }`, []],
    [`{{ '{price}' | text: { price } }}`, []],
    [`{{ name() | text }} {{ 'm' | text }}`, []],
  ])('finds what people read in %s', (code, texts) => {
    expect(textsIn(code)).toEqual(texts);
  });
});

describe(listedTexts, () => {
  const folder = 'tools/generate/texts';

  it('knows in which library a text is', () => {
    expect(listedTexts(folder, []).get('Almost gone')).toBe(
      'listing/availability/widget-stock-level',
    );
  });

  it('leaves out areas on request', () => {
    expect(listedTexts(folder, ['listing']).has('Almost gone')).toBe(false);
  });
});
