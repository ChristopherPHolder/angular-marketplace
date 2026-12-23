import { progressOf } from './paperwork-file';

describe(progressOf, () => {
  const card = { paper: 'Your identity card', file: 'card.jpg' };
  const papers = { paper: 'The papers it has', file: 'papers.pdf' };

  it('waits until everything is there', () => {
    const progress = progressOf({
      job: 'take-off',
      handedIn: [{ ...card, day: '2026-03-05' }],
    });

    expect(progress.missing).toEqual(['The papers it has']);
    expect(progress.readyOn).toBeUndefined();
  });

  it('counts working days from the last paper', () => {
    // A Friday, and two working days.
    const progress = progressOf({
      job: 'take-off',
      handedIn: [
        { ...papers, day: '2026-03-06' },
        { ...card, day: '2026-03-05' },
      ],
    });

    expect(progress).toMatchObject({ missing: [], readyOn: '2026-03-10' });
  });
});
