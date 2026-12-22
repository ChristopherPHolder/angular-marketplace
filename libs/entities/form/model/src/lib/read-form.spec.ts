import { readForm } from './read-form';
import { formWords, selectForms } from './select-forms';
import type { Form } from './form';

const form: Form = {
  id: 'demo:1',
  status: 'draft',
  name: 'Ask for a visit',
  kind: 'form',
  questions: [
    { name: 'how', label: 'How was it?', type: 'scale', min: 0, max: 10 },
    { name: 'why', label: 'Why?', type: 'long-text' },
  ],
  button: 'Send',
  thanks: 'Thank you! We read every answer.',
  language: 'en',
  needsAccount: false,
  once: false,
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  answers: 0,
  opened: 0,
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readForm, () => {
  it('reads what we send, and nothing else', () => {
    expect(readForm({ ...form, surprise: true })).toEqual(form);
  });

  it('refuses it without name', () => {
    expect(readForm({ ...form, name: undefined })).toBeUndefined();
    expect(readForm({ ...form, status: 'made-up' })).toBeUndefined();
    expect(readForm('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readForm({ ...form, intro: Symbol() })).toEqual(form);
  });
});

describe(selectForms, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...form, id: `demo:${id}` }));
    const all = [form, ...others];

    expect(formWords(form)).toContain('Ask for a visit');
    expect(
      selectForms(all, { text: 'ask', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectForms(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectForms(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
