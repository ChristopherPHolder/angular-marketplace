import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { questionMother } from '@marketplace/entities/question/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { QuestionCard } from './question-card/question-card';
import { QuestionHeader } from './question-header/question-header';
import { QuestionHoverCard } from './question-hover-card/question-hover-card';
import { QuestionLabel } from './question-label/question-label';
import { QuestionPicker } from './question-picker/question-picker';
import { QuestionRow } from './question-row/question-row';
import { QuestionSkeleton } from './question-skeleton/question-skeleton';
import { QuestionSummary } from './question-summary/question-summary';
import { QuestionTile } from './question-tile/question-tile';

import { provideRouter } from '@angular/router';

describe('the views of a question', () => {
  it('shows a card with a link to it', async () => {
    mount(QuestionCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Waiting for an answer').length).toBeGreaterThan(
      0,
    );
  });

  it.each<[string, Type<unknown>]>([
    ['row', QuestionRow],
    ['tile', QuestionTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(QuestionHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(QuestionLabel);

    expect(await screen.findByText('Waiting for an answer')).toBeTruthy();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(QuestionSummary);

    expect((await screen.findAllByText('Asked')).length).toBeGreaterThan(0);
    expect(screen.getAllByText('Mar 9, 2026').length).toBeGreaterThan(0);
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(QuestionHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const questions = [
      questionMother.build({ id: 'demo:1', text: 'Comet', status: 'open' }),
      questionMother.build({ id: 'demo:2', text: 'Zephyr', status: 'open' }),
    ];
    TestBed.createComponent(QuestionPicker, {
      bindings: [
        inputBinding('questions', () => questions),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(QuestionSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading questions');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const question = questionMother.build({
    ...{ id: 'demo:1', text: 'Comet', status: 'open' },

    askedAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('question', () => question)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
