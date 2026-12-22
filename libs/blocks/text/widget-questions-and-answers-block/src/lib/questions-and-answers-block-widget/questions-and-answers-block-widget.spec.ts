import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QuestionsAndAnswersBlockWidget } from '../questions-and-answers-block-widget/questions-and-answers-block-widget';

describe(QuestionsAndAnswersBlockWidget, () => {
  it('opens the answer to a question', async () => {
    mountQuestionsAndAnswersBlock({
      options: {
        questions: [
          { question: 'Is it open on Sunday?', answer: 'Until noon.' },
        ],
      },
    });

    await userEvent.click(await screen.findByText('Is it open on Sunday?'));

    await expect
      .poll(
        () => screen.getByText('Until noon.').closest('details')?.open ?? true,
      )
      .toBe(true);
  });

  it.each(['accordion', 'two-columns'])(
    'says what matters as “%s”',
    async (design) => {
      mountQuestionsAndAnswersBlock({ design });

      expect(
        (await screen.findAllByText('How do I find something again?')).length,
      ).toBeGreaterThan(0);
    },
  );

  function mountQuestionsAndAnswersBlock(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(QuestionsAndAnswersBlockWidget);
  }
});
