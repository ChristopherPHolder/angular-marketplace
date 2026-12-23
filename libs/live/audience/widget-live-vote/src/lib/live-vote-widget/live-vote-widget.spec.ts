import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuestionRepositoryFake,
  questionMother,
} from '@marketplace/entities/question/testing';
import {
  AudienceSeed,
  provideAudienceFakes,
} from '@marketplace/live/audience/testing';
import { LiveVoteWidget } from '../live-vote-widget/live-vote-widget';

describe(LiveVoteWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLiveVote({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(questionMother.list(4).map((one) => one.text))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLiveVote({ label: 'In a tab' });

    await screen.findAllByText(questionMother.list(1)[0].text);
    expect(
      screen.queryByRole('heading', { name: 'Questions from the audience' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLiveVote({ seed: { questions: [] } });

    const words = await screen.findByText('Nobody has asked yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLiveVote({ seed: { questions: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('Nobody has asked yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLiveVote({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLiveVote();

    expect(
      (await screen.findAllByText(questionMother.list(1)[0].text)).length,
    ).toBeGreaterThan(0);
  });

  function mountLiveVote({
    seed = {
      questions: questionMother.list(4, { status: 'open', helpful: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AudienceSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAudienceFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(QuestionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LiveVoteWidget);
    return repository;
  }
});
