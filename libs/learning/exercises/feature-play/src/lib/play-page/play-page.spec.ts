import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { PlayExercise } from '@marketplace/learning/exercises/util';
import { PlayPage } from './play-page';

describe(PlayPage, () => {
  it('goes through every kind of task, and saves how it went', async () => {
    const { sent } = mount();
    await tap('Let’s go');

    await screen.findByRole('heading', { name: 'Which one is a tree?' });
    await tap('🍎');
    expect(await screen.findByText('It has leaves')).toBeTruthy();
    await tap('🌳');
    await tap('Next');

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Your answer' }),
      ' 2,5 ',
    );
    await userEvent.keyboard('{Enter}');
    await tap('Next');

    await screen.findByRole('heading', { name: 'What belongs together?' });
    await tap('cat');
    await tap('meow');
    await tap('dog');
    await tap('woof');
    await tap('Next');

    await screen.findByRole('heading', { name: 'Small to big' });
    await tap('ant');
    await tap('fox');
    await tap('elk');
    await tap('Next');

    await screen.findByRole('heading', { name: 'Find a leaf' });
    await tap('Done!');
    await tap('Finish');

    expect(await screen.findByText('You solved 5 of 5.')).toBeTruthy();
    expect(sent()).toEqual([
      {
        seconds: expect.any(Number),
        tasks: [
          { mistakes: 1, isSolved: true },
          ...Array(4).fill({ mistakes: 0, isSolved: true }),
        ],
      },
    ]);
  });

  it('shows the answer to somebody who is stuck', async () => {
    const { sent } = mount({
      ...exercise,
      tasks: [{ kind: 'type', question: 'Two and two?', answers: ['4'] }],
    });
    await tap('Let’s go');

    for (const wrong of ['5', '6']) {
      const field = await screen.findByRole('textbox', { name: 'Your answer' });
      await userEvent.clear(field);
      await userEvent.type(field, `${wrong}{Enter}`);
    }
    await tap('Show me how it goes');
    expect(await screen.findByText('4')).toBeTruthy();
    await tap('Finish');

    expect(await screen.findByText('You solved 0 of 1.')).toBeTruthy();
    expect(sent()).toMatchObject([
      { tasks: [{ mistakes: 2, isSolved: false }] },
    ]);
  });
});

const exercise: PlayExercise = {
  title: 'In the forest',
  tasks: [
    {
      kind: 'choose',
      question: 'Which one is a tree?',
      hint: 'It has leaves',
      options: ['🍎', '🌳'],
      right: ['🌳'],
    },
    { kind: 'type', question: 'Half of five?', answers: ['2.5'] },
    {
      kind: 'match',
      question: 'What belongs together?',
      pairs: [
        { one: 'cat', other: 'meow' },
        { one: 'dog', other: 'woof' },
      ],
    },
    { kind: 'order', question: 'Small to big', items: ['ant', 'fox', 'elk'] },
    { kind: 'do', question: 'Find a leaf' },
  ],
};

async function tap(name: string): Promise<void> {
  await userEvent.click(await screen.findByRole('button', { name }));
}

function mount(shown = exercise) {
  TestBed.configureTestingModule({
    providers: [
      provideMarket({ market: 'school', name: 'School' }),
      provideNoLayouts(),
      provideTrackerFake(),
      provideWidgetRegistryFake(),
      provideApiClientFake(),
    ],
  });
  const api = TestBed.inject(ApiClientFake);
  api.onGet('markets/school/areas/learning/play/secret', shown);
  TestBed.createComponent(PlayPage, {
    bindings: [inputBinding('id', () => 'secret')],
  });
  return { sent: () => api.writes.map(({ body }) => body) };
}
