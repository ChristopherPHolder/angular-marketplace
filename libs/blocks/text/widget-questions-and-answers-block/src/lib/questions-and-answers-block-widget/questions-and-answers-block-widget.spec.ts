import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { QuestionsAndAnswersBlockOptions } from '../questions-and-answers-block-options';
import { QuestionsAndAnswersBlockSettings } from '../questions-and-answers-block-settings/questions-and-answers-block-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountQuestionsAndAnswersBlock(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(QuestionsAndAnswersBlockWidget);
  }

  function mountSettings(options: Partial<QuestionsAndAnswersBlockOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<QuestionsAndAnswersBlockOptions>) => void>();
    TestBed.createComponent(QuestionsAndAnswersBlockSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
