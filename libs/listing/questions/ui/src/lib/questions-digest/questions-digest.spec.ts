import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Question, questionTitle } from '@marketplace/entities/question/model';
import { questionMother } from '@marketplace/entities/question/testing';
import { QuestionsDigest } from '../questions-digest/questions-digest';

describe(QuestionsDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = questionMother.list(2);
    mountQuestionsDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(questionTitle));
  });

  function mountQuestionsDigest(total: number, newest: readonly Question[]) {
    TestBed.createComponent(QuestionsDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
