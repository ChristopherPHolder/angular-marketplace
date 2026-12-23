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
import { courseProgressTitle } from '@marketplace/entities/course-progress/model';
import {
  CourseProgressRepositoryFake,
  courseProgressMother,
} from '@marketplace/entities/course-progress/testing';
import {
  CertificatesSeed,
  provideCertificatesFakes,
} from '@marketplace/learning/certificates/testing';
import { MyCertificatesPage } from '../my-certificates-page/my-certificates-page';

describe(MyCertificatesPage, () => {
  it('shows what there is', async () => {
    const courseProgresses = courseProgressMother.list(3, {});
    await openPage({ courseProgresses });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'My certificates' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(courseProgressTitle(courseProgresses[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { courseProgresses: courseProgressMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const courseProgresses = courseProgressMother.list(1, {});
    await openPage({ courseProgresses }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CourseProgressRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(courseProgressTitle(courseProgresses[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = courseProgressMother.list(2);
    await openPage(
      {
        courseProgresses: [
          { ...first, status: 'started' },
          { ...second, status: 'finished' },
        ],
      },
      '?status=finished',
    );

    expect(
      (await screen.findAllByText(courseProgressTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(courseProgressTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CertificatesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCertificatesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: MyCertificatesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CourseProgressRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
