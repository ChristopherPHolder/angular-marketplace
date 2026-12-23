import { readDocument } from './read-document';
import { documentWords, selectDocuments } from './select-documents';
import type { Document } from './document';

const document: Document = {
  id: 'demo:1',
  status: 'draft',
  title: 'Rental contract',
  number: 'D-2001',
  kind: 'contract',
  version: 1,
  confirmedByIds: ['demo:1'],
  updatedAt: '2026-03-09T12:00:00Z',
};

describe(readDocument, () => {
  it('reads what we send, and nothing else', () => {
    expect(readDocument({ ...document, surprise: true })).toEqual(document);
  });

  it('refuses it without title', () => {
    expect(readDocument({ ...document, title: undefined })).toBeUndefined();
    expect(readDocument({ ...document, status: 'made-up' })).toBeUndefined();
    expect(readDocument('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readDocument({ ...document, visibility: Symbol() })).toEqual(
      document,
    );
  });
});

describe(selectDocuments, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...document, id: `demo:${id}` }));
    const all = [document, ...others];

    expect(documentWords(document)).toContain('Rental contract');
    expect(
      selectDocuments(all, { text: 'rental', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectDocuments(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectDocuments(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
