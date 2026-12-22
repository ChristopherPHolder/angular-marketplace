import { wordsOf, wordsOfAll } from './words-of';

describe(wordsOf, () => {
  it('keeps the words of two elements apart', () => {
    const list = document.createElement('ul');
    list.innerHTML = '<li><b>Tread</b><i>20%</i></li><li> Clutch\n </li>';

    expect(wordsOf(list)).toBe('Tread 20% Clutch');
    expect(wordsOfAll([...list.children])).toEqual(['Tread 20%', 'Clutch']);
  });
});
