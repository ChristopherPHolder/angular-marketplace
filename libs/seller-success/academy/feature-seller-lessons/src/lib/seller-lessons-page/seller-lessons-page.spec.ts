import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import {
  AcademySeed,
  provideAcademyFakes,
} from '@marketplace/seller-success/academy/testing';
import { SellerLessonsPage } from '../seller-lessons-page/seller-lessons-page';

describe(SellerLessonsPage, () => {
  it('shows what there is', async () => {
    const courses = courseMother.list(3, {});
    await openPage({ courses });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Seller lessons' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(courseTitle(courses[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      courses: [
        courseMother.build({ id: 'demo:1', title: 'Lantern' }),
        courseMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ courses: courseMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const courses = courseMother.list(1, {});
    await openPage({ courses }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CourseRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(courseTitle(courses[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ courses: courseMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Publish (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CourseRepositoryFake)
          .getCourses()
          .map(({ status }) => status),
      )
      .toEqual(['published', 'published']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = courseMother.list(2);
    await openPage(
      {
        courses: [
          { ...first, status: 'draft' },
          { ...second, status: 'published' },
        ],
      },
      '?status=published',
    );

    expect(
      (await screen.findAllByText(courseTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(courseTitle(first))).toEqual([]);
  });

  async function openPage(seed: AcademySeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAcademyFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: SellerLessonsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CourseRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
