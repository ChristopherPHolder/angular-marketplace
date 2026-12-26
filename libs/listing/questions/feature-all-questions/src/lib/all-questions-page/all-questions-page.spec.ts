import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ActionsFake } from '@marketplace/core/actions/testing';
import { Question } from '@marketplace/entities/question/model';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import {
  QuestionsSeed,
  provideQuestionsFakes,
} from '@marketplace/listing/questions/testing';
import { AllQuestionsPage } from './all-questions-page';

describe(AllQuestionsPage, () => {
  const answered = [
    asked('How will it be packed?', { helpful: 1 }),
    asked('Is the receipt still there?', { helpful: 9 }),
  ];

  it('finds what was asked before while somebody writes', async () => {
    await openPage({ questions: answered });
    await expect
      .poll(titles)
      .toEqual(['Is the receipt still there?', 'How will it be packed?']);

    await userEvent.type(askField(), 'Is it packed well');

    await expect.poll(titles).toEqual(['How will it be packed?']);
    expect(screen.getByText('Asked before: 1')).toBeTruthy();
  });

  it('sends the question, and shows that it waits', async () => {
    await openPage({ questions: answered });

    await userEvent.type(askField(), 'How heavy is it?');
    await userEvent.click(askButton());

    await screen.findByText('Your question is on its way');
    await expect.poll(async () => (await titles())[0]).toBe('How heavy is it?');
    expect(TestBed.inject(QuestionRepositoryFake).all()).toContainEqual(
      expect.objectContaining({
        text: 'How heavy is it?',
        listingId: 'demo:1',
        askedById: 'demo:1',
      }),
    );
  });

  it('has visitors sign in first, and keeps what they wrote', async () => {
    await openPage({ isVisitor: true });

    await userEvent.type(askField(), 'How heavy is it?');
    await userEvent.click(askButton());

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([
        {
          name: 'question.ask',
          params: { listingId: 'demo:1', text: 'How heavy is it?' },
        },
      ]);
    expect(TestBed.inject(QuestionRepositoryFake).all()).toHaveLength(5);
  });

  it('lets whoever sells it answer, instead of asking', async () => {
    await openPage({
      questions: [asked('Is it light?', { status: 'open', answer: undefined })],
      sellerId: 'demo:shop',
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Answer' }),
    );
    await userEvent.type(screen.getByLabelText('Your answer'), 'Very light.');
    await userEvent.click(
      screen.getByRole('button', { name: 'Send the answer' }),
    );

    await screen.findByText('Very light.');
    expect(screen.queryByLabelText('What do you want to know?')).toBeNull();
  });

  it('shows a seller everything that waits, and what others asked', async () => {
    await openPage(
      {
        questions: [
          ...answered,
          asked('Is it light?', { status: 'open', answer: undefined }),
        ],
        sellerId: 'demo:shop',
      },
      '/questions',
    );
    const waiting = (
      await screen.findByRole('heading', { name: 'Waiting for you: 1' })
    ).closest('section') as HTMLElement;

    expect(within(waiting).getByText('Is it light?')).toBeTruthy();
    expect(await screen.findByText('Is the receipt still there?')).toBeTruthy();
  });

  function asked(text: string, changes: Partial<Question> = {}): Question {
    return questionMother.build({
      id: `demo:${text}`,
      text,
      listingId: 'demo:1',
      answer: 'Yes.',
      ...changes,
    });
  }

  const titles = async () =>
    (await screen.findAllByRole('heading', { level: 3 })).map(
      ({ textContent }) => textContent,
    );
  const askField = () => screen.getByLabelText('What do you want to know?');
  const askButton = () =>
    screen.getByRole('button', { name: 'Ask the seller' });

  async function openPage(
    seed: QuestionsSeed,
    url = '/questions?listingId=demo:1',
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideQuestionsFakes(seed),
        provideRouter([{ path: '**', component: AllQuestionsPage }]),
      ],
    });
    await RouterTestingHarness.create(url);
  }
});
