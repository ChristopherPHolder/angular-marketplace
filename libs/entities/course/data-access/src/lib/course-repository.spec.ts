import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import type { ListRequest } from '@marketplace/core/api/util';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Course } from '@marketplace/entities/course/model';
import { CourseLoader } from './course-loader';
import { CourseRepository } from './course-repository';

// Not the mother: that one is built on this library.
const course: Course = {
  id: 'demo:1',
  status: 'draft',
  title: 'Good pictures of goods',
  summary: 'Short lessons with something to try at once.',
  userId: 'demo:1',
  userName: 'Somebody',
  level: 'starter',
  price: { amount: 0, currency: 'EUR' },
  lessons: [{ title: 'Before you start', minutes: 3 }],
  learners: 0,
};
const createMany = (count: number) =>
  Array.from({ length: count }, (_, index) => ({
    ...course,
    id: `demo:${index + 1}`,
  }));

describe(CourseRepository, () => {
  it('asks for a page of its own market', async () => {
    const { repository, api } = createCourseRepository();
    api.onGet('markets/orbit/courses', {
      items: createMany(2),
      total: 9,
      page: 2,
      pageSize: 2,
    });

    const page = await repository.list({
      text: 'comet',
      sort: '-id',
      page: 2,
      filters: { id: 'demo:1' },
    });

    expect(page).toMatchObject({
      items: [{ id: 'demo:1' }, { id: 'demo:2' }],
      total: 9,
    });
    expect(api.reads[0].params).toMatchObject({
      text: 'comet',
      sort: '-id',
      page: 2,
      'filter.id': 'demo:1',
    });
  });

  it('leaves out what came in broken', async () => {
    const { repository, api } = createCourseRepository();
    const items = [{ id: 'demo:7' }, course];
    api.onGet('markets/orbit/courses', {
      items,
      total: 2,
      page: 1,
      pageSize: 24,
    });

    expect((await repository.list()).items).toEqual([course]);
  });

  it('finds many in the order asked for, a few at a time', async () => {
    const { repository, api } = createCourseRepository();
    const all = createMany(60);
    api.onGet('markets/orbit/courses', ({ params }) => {
      const ids = String(params['ids']).split(',');
      return {
        items: all.filter(({ id }) => ids.includes(id)),
        total: 0,
        page: 1,
        pageSize: 50,
      };
    });

    const found = await repository.find([
      'demo:60',
      'demo:99',
      ...all.map(({ id }) => id),
    ]);

    expect(found.slice(0, 2).map(({ id }) => id)).toEqual([
      'demo:60',
      'demo:1',
    ]);
    expect(found).toHaveLength(61);
    expect(api.reads).toHaveLength(2);
  });

  it('sends changes to where it came from', async () => {
    const { repository, api } = createCourseRepository();
    api.onPut('markets/orbit/courses/demo%3A1', ({ body }) => ({
      ...course,
      ...(body as object),
    }));

    const changed = await repository.change('demo:1', {
      title: 'Something else',
    });
    await repository.remove('demo:1');

    expect(changed.title).toBe('Something else');
    expect(api.writes).toMatchObject([
      { method: 'PUT', body: { title: 'Something else' } },
      { method: 'DELETE', path: 'markets/orbit/courses/demo%3A1' },
    ]);
  });
});

describe(CourseLoader, () => {
  it('follows the id, and waits while there is none', async () => {
    const { api } = createCourseRepository();
    api.onGet('markets/orbit/courses/demo%3A1', course);
    api.onGet('markets/orbit/courses/demo%3A2', { ...course, id: 'demo:2' });
    const id = signal<string | undefined>(undefined);
    const one = TestBed.runInInjectionContext(() =>
      TestBed.inject(CourseLoader).one(id),
    );
    expect(one.status()).toBe('idle');

    id.set('demo:1');
    await expect.poll(() => one.value()?.id).toBe('demo:1');
    id.set('demo:2');

    await expect.poll(() => one.value()?.id).toBe('demo:2');
  });

  it('loads a list only once somebody knows what to ask for', async () => {
    const { api } = createCourseRepository();
    api.onGet('markets/orbit/courses', {
      items: createMany(2),
      total: 2,
      page: 1,
      pageSize: 24,
    });
    const request = signal<ListRequest | undefined>(undefined);
    const some = TestBed.runInInjectionContext(() =>
      TestBed.inject(CourseLoader).list(request),
    );
    expect(some.status()).toBe('idle');

    request.set({ text: 'comet' });

    await expect.poll(() => some.value()?.total).toBe(2);
    expect(api.reads.map(({ params }) => params?.['text'])).toEqual(['comet']);
  });

  it('says when a list could not be loaded', async () => {
    const { api } = createCourseRepository();
    api.fail('GET', 'markets/orbit/courses', 503);

    const all = TestBed.runInInjectionContext(() =>
      TestBed.inject(CourseLoader).list(),
    );

    await expect.poll(() => all.status()).toBe('error');
    expect(all.hasValue()).toBe(false);
  });
});

function createCourseRepository() {
  TestBed.configureTestingModule({
    providers: [provideApiClientFake(), provideMarket({ market: 'orbit' })],
  });
  return {
    repository: TestBed.inject(CourseRepository),
    api: TestBed.inject(ApiClientFake),
  };
}
