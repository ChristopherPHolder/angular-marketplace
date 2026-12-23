import { readProject } from './read-project';
import { projectWords, selectProjects } from './select-projects';
import type { Project } from './project';

const project: Project = {
  id: 'demo:1',
  status: 'planned',
  name: 'New store in Northfield',
  ownerId: 'demo:1',
  ownerName: 'Somebody',
  budget: { amount: 2000, currency: 'EUR' },
  spent: { amount: 0, currency: 'EUR' },
  progress: 0,
  startsAt: '2026-03-09T12:00:00Z',
  dueAt: '2026-03-09T12:00:00Z',
};

describe(readProject, () => {
  it('reads what we send, and nothing else', () => {
    expect(readProject({ ...project, surprise: true })).toEqual(project);
  });

  it('refuses it without name', () => {
    expect(readProject({ ...project, name: undefined })).toBeUndefined();
    expect(readProject({ ...project, status: 'made-up' })).toBeUndefined();
    expect(readProject('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readProject({ ...project, summary: Symbol() })).toEqual(project);
  });
});

describe(selectProjects, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...project, id: `demo:${id}` }));
    const all = [project, ...others];

    expect(projectWords(project)).toContain('New store in Northfield');
    expect(
      selectProjects(all, { text: 'new', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectProjects(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectProjects(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
