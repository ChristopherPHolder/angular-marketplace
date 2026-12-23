import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideExpertsFakes } from '@marketplace/community/experts/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { QuestionRepositoryFake } from '@marketplace/entities/question/testing';
import { AskAnExpertPage } from '../ask-an-expert-page/ask-an-expert-page';

describe(AskAnExpertPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Question: 'Harbour' });
    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByText('An expert answers within two days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(QuestionRepositoryFake).getQuestions()).toHaveLength(
      1,
    );
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(QuestionRepositoryFake).getQuestions()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(QuestionRepositoryFake).refuse(503);
    await fillInForm({ Question: 'Harbour' });
    await userEvent.click(await screen.findByRole('button', { name: 'Ask' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideExpertsFakes({ questions: [] }), provideRouter([])],
    });
    TestBed.createComponent(AskAnExpertPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
