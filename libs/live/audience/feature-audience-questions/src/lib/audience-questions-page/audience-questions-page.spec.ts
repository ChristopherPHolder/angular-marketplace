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
import { questionTitle } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import {
  AudienceSeed,
  provideAudienceFakes,
} from '@marketplace/live/audience/testing';
import { AudienceQuestionsPage } from '../audience-questions-page/audience-questions-page';

describe(AudienceQuestionsPage, () => {
  it('shows what there is', async () => {
    const questions = questionMother.list(3, {});
    await openPage({ questions });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Audience questions',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(questionTitle(questions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      questions: [
        questionMother.build({ id: 'demo:1', text: 'Lantern' }),
        questionMother.build({ id: 'demo:2', text: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ questions: questionMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const questions = questionMother.list(1, {});
    await openPage({ questions }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(QuestionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(questionTitle(questions[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = questionMother.list(2);
    await openPage(
      {
        questions: [
          { ...first, status: 'open' },
          { ...second, status: 'answered' },
        ],
      },
      '?status=answered',
    );

    expect(
      (await screen.findAllByText(questionTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(questionTitle(first))).toEqual([]);
  });

  async function openPage(seed: AudienceSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAudienceFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AudienceQuestionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(QuestionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
