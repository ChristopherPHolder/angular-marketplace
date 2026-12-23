import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { courseTitle } from '@marketplace/entities/course/model';
import {
  CourseRepositoryFake,
  courseMother,
} from '@marketplace/entities/course/testing';
import {
  ExercisesSeed,
  provideExercisesFakes,
} from '@marketplace/learning/exercises/testing';
import { QuestionOfTheDayWidget } from '../question-of-the-day-widget/question-of-the-day-widget';

const course = courseMother.build({ id: 'demo:1', status: 'published' });

describe(QuestionOfTheDayWidget, () => {
  it('leads to all about it', async () => {
    mountQuestionOfTheDay();

    const link = await screen.findByRole('link', {
      name: 'Open practice today',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/learning/exercises');
  });

  it('disappears when there is nothing to show', async () => {
    mountQuestionOfTheDay({
      seed: { courses: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing to practise');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountQuestionOfTheDay({ seed: { courses: [] } });

    const words = await screen.findByText('Nothing to practise');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountQuestionOfTheDay({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountQuestionOfTheDay();

    expect(
      (await screen.findAllByText(courseTitle(course))).length,
    ).toBeGreaterThan(0);
  });

  function mountQuestionOfTheDay({
    seed = { courses: [course] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExercisesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExercisesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CourseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(QuestionOfTheDayWidget);
    return repository;
  }
});
