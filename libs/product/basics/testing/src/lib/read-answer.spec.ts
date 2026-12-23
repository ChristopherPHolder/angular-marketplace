import { readAnswer } from './read-answer';

describe(readAnswer, () => {
  afterEach(() => document.body.replaceChildren());

  it.each(['status', 'alert'])('reads a %s', (role) => {
    expect(readAnswer()).toBe('');
    document.body.innerHTML = `<p role="${role}"><b>It fits</b> just so</p>`;

    expect(readAnswer()).toBe('It fits just so');
  });
});
