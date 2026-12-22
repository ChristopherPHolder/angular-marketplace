import { Binding, Type, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { formAnswerMother } from '@marketplace/entities/form-answer/testing';
import { screen } from '@testing-library/dom';
import { FormAnswerCard } from './form-answer-card/form-answer-card';
import { FormAnswerLabel } from './form-answer-label/form-answer-label';
import { FormAnswerRow } from './form-answer-row/form-answer-row';
import { FormAnswerSkeleton } from './form-answer-skeleton/form-answer-skeleton';
import { provideRouter } from '@angular/router';

describe('the views of an answer', () => {
  it('shows a card with a link to it', async () => {
    mount(FormAnswerCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('New').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([['row', FormAnswerRow]])(
    'shows its name in a %s, also without a link',
    async (_, view) => {
      mount(view);

      expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

      expect(screen.queryByRole('link')).toBeNull();
    },
  );

  it('says where it stands', async () => {
    mount(FormAnswerLabel);

    expect(await screen.findByText('New')).toBeTruthy();
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(FormAnswerSkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading answers');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string) {
  const formAnswer = formAnswerMother.build({
    ...{ id: 'demo:1', from: 'Comet', status: 'new' },

    sentAt: '2026-03-09T12:00:00Z',
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('formAnswer', () => formAnswer)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
