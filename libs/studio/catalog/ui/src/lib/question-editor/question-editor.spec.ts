import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { QuestionEditor } from './question-editor';

const size = { name: 'size', label: 'Size', type: 'text' };
const color = { name: 'color', label: 'Color', type: 'text' };

describe(QuestionEditor, () => {
  it('moves a question with the keyboard', async () => {
    const { questions } = mountEditor([size, color]);

    screen.getByRole('button', { name: 'Move Size' }).focus();
    await userEvent.keyboard(' {ArrowDown} ');

    await expect
      .poll(() => questions().map(({ name }) => name))
      .toEqual(['color', 'size']);
  });

  it('asks what others ask, and says who they are', async () => {
    const { questions } = mountEditor([size]);

    await userEvent.click(
      screen.getByRole('button', { name: 'Ask something else' }),
    );
    await userEvent.click(screen.getByRole('button', { name: /Color.*Bag/ }));

    expect(questions()).toEqual([size, color]);
  });

  it('closes a question when somebody goes on to another kind', async () => {
    const { about } = mountEditor([size]);
    await userEvent.click(screen.getByRole('button', { name: /^Size/ }));
    expect(screen.getByRole('dialog', { name: 'Size' })).toBeTruthy();

    about.set('bag');

    await expect
      .poll(() => screen.queryByRole('dialog', { name: 'Size' }))
      .toBeNull();
  });

  it('only shows them to people who may not change them', () => {
    mountEditor([], true);

    expect(screen.getByText('Nothing yet')).toBeTruthy();
    expect(
      screen.queryByRole('button', { name: 'Ask something else' }),
    ).toBeNull();
  });

  function mountEditor(start: readonly AttributeDefinition[], locked = false) {
    const about = signal('shoe');
    const questions = signal(start);
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    TestBed.createComponent(QuestionEditor, {
      bindings: [
        inputBinding('about', about),
        inputBinding('questions', questions),
        inputBinding('fieldTypes', () => [{ value: 'text', label: 'Text' }]),
        inputBinding('known', () => [{ attribute: color, askedBy: ['Bag'] }]),
        inputBinding('locked', () => locked),
        inputBinding('emptyHeading', () => 'Nothing yet'),
        inputBinding('emptyText', () => 'Ask for something.'),
        outputBinding<readonly AttributeDefinition[]>('changed', (changed) =>
          questions.set(changed),
        ),
      ],
    });
    TestBed.tick();
    return { about, questions };
  }
});
