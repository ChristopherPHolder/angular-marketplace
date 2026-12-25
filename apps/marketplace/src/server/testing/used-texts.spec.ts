// @vitest-environment node
import { textsIn } from './used-texts';

describe(textsIn, () => {
  it.each([
    [`{{ 'Add to bag' | text }}`, ['Add to bag']],
    [`{{ "Don't save" | text }}`, ["Don't save"]],
    [`[label]="'{count} reviews' | text: { count }"`, ['{count} reviews']],
    [`{{ (isNew() ? 'New' : 'Used') | text }}`, ['New', 'Used']],
    [`{{ (state() === 'open' ? 'Open' : 'Shut') | text }}`, ['Open', 'Shut']],
    [
      `<core-page-heading heading="Your bag" intro="Still\n  there" />`,
      ['Your bag', 'Still there'],
    ],
    [`<ds-card heading="Not translated" [heading]="title()" />`, []],
    [`{{ '{price}' | text: { price } }}`, []],
    [`{{ name() | text }} {{ 'm' | text }}`, []],
    [
      `{{ size() | amount: 'seats' }} {{ price() | amount: 'money' }}`,
      ['seats'],
    ],
  ])('finds what people read in the template %s', (template, texts) => {
    expect(textsIn(template, 'bag.html')).toEqual(texts);
  });

  it.each([
    [
      `this.texts.text(one ? '1 day' : '{n} days', { n })`,
      ['1 day', '{n} days'],
    ],
    [
      `this.texts.text('It\\'s, well, here', { a: 'No' })`,
      ["It's, well, here"],
    ],
    [`({ name: 'size', label: 'Shoe size', icon: 'ruler' })`, ['Shoe size']],
    [`({ submit: 'Send', where: [{ name: 'Not this one' }] })`, ['Send']],
    [`[heading('Its class'), text('More', 'Title')]`, ['Its class', 'More']],
    [`[text('made-of', 'Field'), text('', 'Name')]`, []],
    [`[yesNo(true, 'Show it all'), oneOf(['Big one'], 'Its size')]`, []],
    [`({ rows: ['Size | 38 | Too small'] })`, ['Size', 'Too small']],
    [`({ title: 'home' })`, []],
    [`({ title: answers.text('title') })`, []],
    [`// 'Not this' | text`, []],
    [`if (title === 'Not this') throw new Error('Nor this')`, []],
  ])('finds what people read in the code %s', (code, texts) => {
    expect(textsIn(code, 'bag.ts')).toEqual(texts);
  });
});
