import { ShowDraft, isPreviewMessage } from './preview-messages';

describe(isPreviewMessage, () => {
  const draft: ShowDraft = { type: 'studio:show', changes: {} };

  it('knows a message from the studio', () => {
    expect(isPreviewMessage(sent(draft), 'studio:show')).toBe(true);
  });

  it('trusts nothing from another address', () => {
    const message = sent(draft, 'https://elsewhere.example');

    expect(isPreviewMessage(message, 'studio:show')).toBe(false);
  });

  it('leaves alone what other windows talk about', () => {
    for (const data of [{ type: 'webpack' }, 'hello', null, undefined]) {
      expect(isPreviewMessage(sent(data), 'studio:show')).toBe(false);
    }
  });

  const sent = (data: unknown, origin = location.origin) =>
    new MessageEvent<unknown>('message', { data, origin });
});
