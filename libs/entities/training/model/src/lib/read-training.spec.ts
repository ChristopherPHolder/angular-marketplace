import { readTraining } from './read-training';
import { trainingWords, selectTrainings } from './select-trainings';
import type { Training } from './training';

const training: Training = {
  id: 'demo:1',
  status: 'open',
  title: 'Fire safety',
  userId: 'demo:1',
  userName: 'Somebody',
  topic: 'safety',
  hours: 1,
  required: false,
  dueAt: '2026-03-09T12:00:00Z',
  validMonths: 6,
};

describe(readTraining, () => {
  it('reads what we send, and nothing else', () => {
    expect(readTraining({ ...training, surprise: true })).toEqual(training);
  });

  it('refuses it without title', () => {
    expect(readTraining({ ...training, title: undefined })).toBeUndefined();
    expect(readTraining({ ...training, status: 'made-up' })).toBeUndefined();
    expect(readTraining('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readTraining({ ...training, trainer: Symbol() })).toEqual(training);
  });
});

describe(selectTrainings, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...training, id: `demo:${id}` }));
    const all = [training, ...others];

    expect(trainingWords(training)).toContain('Fire safety');
    expect(
      selectTrainings(all, { text: 'fire', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectTrainings(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectTrainings(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
