// @vitest-environment node
import { createPluginServer } from '@marketplace/server/testing';
import { learningServer } from './learning-server';

const leaves = {
  title: 'Leaves',
  day: '2027-01-04',
  tasks: [
    {
      kind: 'choose',
      question: 'An oak?',
      options: ['🍁', '🌳'],
      right: ['🌳'],
    },
    { kind: 'type', question: 'Two and two leaves?', answers: ['4', 'four'] },
  ],
};
const went = {
  seconds: 60,
  tasks: [
    { mistakes: 0, isSolved: true },
    { mistakes: 2, isSolved: false },
  ],
};

describe('learningServer', () => {
  it('lets whoever has the link play, and tells the owner how it went', async () => {
    const { ada, child, id, key } = await make();

    const shown = (await child.get(`/play/${key}`)).json();
    expect(shown).toMatchObject({ title: 'Leaves', tasks: leaves.tasks });
    expect(shown).not.toHaveProperty('results');
    expect((await child.post(`/play/${key}/results`, went)).statusCode).toBe(
      204,
    );

    expect((await ada.get(`/exercises/${id}`)).json().results).toMatchObject([
      went,
    ]);
    expect((await ada.get('/exercises')).json().items).toMatchObject([
      { title: 'Leaves', tasks: 2, played: 1, solved: 1 },
    ]);
  });

  it('shows nobody the exercises of others', async () => {
    const { server, child, id } = await make();
    const other = await server.signedIn('ben');

    expect((await child.get('/exercises')).statusCode).toBe(401);
    expect((await other.get('/exercises')).json()).toEqual({ items: [] });
    expect((await other.get(`/exercises/${id}`)).statusCode).toBe(404);
    expect((await other.delete(`/exercises/${id}`)).statusCode).toBe(404);
  });

  it('keeps the link when an exercise changes, and forgets it with the exercise', async () => {
    const { ada, child, id, key } = await make();
    await child.post(`/play/${key}/results`, went);

    const [, second] = leaves.tasks;
    const changed = await ada.put(`/exercises/${id}`, {
      ...leaves,
      tasks: [second],
    });
    expect(changed.json()).toMatchObject({ results: [] });
    expect((await child.get(`/play/${key}`)).json().tasks).toEqual([second]);
    // The child still had the old one open.
    expect((await child.post(`/play/${key}/results`, went)).statusCode).toBe(
      409,
    );

    await ada.delete(`/exercises/${id}`);
    expect((await child.get(`/play/${key}`)).statusCode).toBe(404);
  });

  it.each([
    [
      'an answer that can’t be chosen',
      { kind: 'choose', question: '?', options: ['a', 'b'], right: ['c'] },
    ],
    [
      'a picture from elsewhere',
      {
        kind: 'do',
        question: '?',
        picture: { src: 'https://a.test/b.png', alt: '', width: 1, height: 1 },
      },
    ],
  ])('refuses %s', async (_, task) => {
    const ada = await (
      await createPluginServer(learningServer)
    ).signedIn('ada');

    const answer = await ada.post('/exercises', { ...leaves, tasks: [task] });

    expect(answer.statusCode).toBe(400);
  });
});

async function make() {
  const server = await createPluginServer(learningServer);
  const ada = await server.signedIn('ada');
  const made = await ada.post('/exercises', leaves);
  expect(made.statusCode).toBe(201);
  const { id, page } = made.json();
  expect(page).toMatch(/^https?:\/\/.+\/sneakers\/learning\/exercises\/play\//);
  const key: string = page.split('/').at(-1);
  const child = server.visitor();
  // What every page gives to whoever opens it.
  child.cookies['XSRF-TOKEN'] = 'token';
  return { server, ada, child, id, key };
}
