import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FormsSeed,
  provideFormsFakes,
} from '@marketplace/content/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  FormAnswerRepositoryFake,
  formAnswerMother,
} from '@marketplace/entities/form-answer/testing';
import { FormAnswersTodayWidget } from '../form-answers-today-widget/form-answers-today-widget';

describe(FormAnswersTodayWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFormAnswersToday({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(formAnswerMother.list(4).map((one) => one.from))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFormAnswersToday({ label: 'In a tab' });

    await screen.findAllByText(formAnswerMother.list(1)[0].from);
    expect(
      screen.queryByRole('heading', { name: 'Latest answers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFormAnswersToday({
      seed: { formAnswers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No answers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFormAnswersToday({ seed: { formAnswers: [] } });

    const words = await screen.findByText('No answers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFormAnswersToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFormAnswersToday();

    expect(
      (await screen.findAllByText(formAnswerMother.list(1)[0].from)).length,
    ).toBeGreaterThan(0);
  });

  function mountFormAnswersToday({
    seed = {
      formAnswers: formAnswerMother.list(4, { sentAt: '2026-03-02T10:00:00Z' }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FormsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFormsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(FormAnswerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FormAnswersTodayWidget);
    return repository;
  }
});
