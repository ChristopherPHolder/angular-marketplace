import type { Document } from './document';
import {
  canDocumentBecome,
  documentEndsSoon,
  documentProblem,
  isDocumentConfirmedBy,
  isDocumentOpen,
  mayReadDocument,
  nextDocumentStatuses,
} from './document-rules';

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
const create = (changes: Partial<Document> = {}): Document => ({
  ...document,
  ...changes,
});

describe('the rules of a document', () => {
  it('goes from draft only where it may', () => {
    const one = create({ status: 'draft' });

    expect(nextDocumentStatuses(one)).toEqual(['review', 'final']);
    expect(canDocumentBecome(one, 'review')).toBe(true);
    expect(canDocumentBecome(one, 'expired')).toBe(false);
  });

  it('knows when there is nothing left to do', () => {
    expect(isDocumentOpen(create({ status: 'draft' }))).toBe(true);
    expect(isDocumentOpen(create({ status: 'deleted' }))).toBe(false);
  });

  it('has to be kept for as long as it says', () => {
    const archived = create({
      status: 'archived',
      keepUntil: '2026-04-01T00:00:00Z',
    });
    const deleted = { ...archived, status: 'deleted' as const };

    expect(
      documentProblem(deleted, archived, new Date('2026-03-09T12:00:00Z')),
    ).toBe('This has to be kept for longer');
    expect(
      documentProblem(deleted, archived, new Date('2026-04-02T12:00:00Z')),
    ).toBeUndefined();
  });

  it('is only final with something in it', () => {
    expect(documentProblem(create({ status: 'final' }))).toBe(
      'There is nothing in it yet',
    );
    expect(
      documentProblem(create({ status: 'final', fileName: 'tax.pdf' })),
    ).toBeUndefined();
  });

  it('warns before it ends', () => {
    const contract = create({
      status: 'final',
      endsAt: '2026-04-01T00:00:00Z',
    });

    expect(documentEndsSoon(contract, new Date('2026-03-09T12:00:00Z'))).toBe(
      true,
    );
    expect(documentEndsSoon(contract, new Date('2025-12-09T12:00:00Z'))).toBe(
      false,
    );
    expect(
      documentProblem(
        create({
          startsAt: '2026-04-02T00:00:00Z',
          endsAt: '2026-04-01T00:00:00Z',
        }),
      ),
    ).toBe('It can’t end before it starts');
  });

  it('is read by those it was shared with', () => {
    const report = create({
      kind: 'report',
      status: 'final',
      visibility: 'everyone',
      ownerId: 'demo:3',
      readerIds: [],
    });
    const somebody = { userId: 'demo:9' };
    const colleague = { userId: 'demo:27', worksHere: true };

    expect(mayReadDocument(report)).toBe(true);
    expect(mayReadDocument({ ...report, status: 'draft' }, colleague)).toBe(
      false,
    );
    expect(mayReadDocument({ ...report, visibility: 'signed-in' })).toBe(false);
    expect(
      mayReadDocument({ ...report, visibility: 'signed-in' }, somebody),
    ).toBe(true);
    expect(
      mayReadDocument({ ...report, visibility: 'company' }, somebody),
    ).toBe(false);
    expect(
      mayReadDocument({ ...report, visibility: 'company' }, colleague),
    ).toBe(true);
    expect(
      mayReadDocument({ ...report, visibility: 'certain' }, colleague),
    ).toBe(false);
    expect(
      mayReadDocument(
        { ...report, visibility: 'certain', readerIds: ['demo:9'] },
        somebody,
      ),
    ).toBe(true);
    expect(
      mayReadDocument(
        { ...report, visibility: 'certain', status: 'draft' },
        { userId: 'demo:3' },
      ),
    ).toBe(true);
  });

  it('never shows a contract outside the company', () => {
    const contract = create({
      kind: 'contract',
      status: 'final',
      fileName: 'rent.pdf',
      visibility: 'everyone',
      ownerId: 'demo:3',
      readerIds: [],
    });

    expect(documentProblem(contract)).toBe(
      'Only reports and certificates can be seen outside the company',
    );
    expect(mayReadDocument(contract)).toBe(false);
    expect(mayReadDocument(contract, { userId: 'demo:9' })).toBe(false);
    expect(
      documentProblem({ ...contract, visibility: 'company' }),
    ).toBeUndefined();
  });

  it('remembers who read it', () => {
    expect(
      isDocumentConfirmedBy(create({ confirmedByIds: ['demo:3'] }), 'demo:3'),
    ).toBe(true);
    expect(
      isDocumentConfirmedBy(create({ confirmedByIds: [] }), 'demo:3'),
    ).toBe(false);
  });
});
