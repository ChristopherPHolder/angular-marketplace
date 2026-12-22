import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { DiffView } from './diff-view';

const STORY = Array.from({ length: 12 }, (_, line) => `Line ${line + 1}`);

describe(DiffView, () => {
  it('marks what is new and what is gone', () => {
    const page = mount('Oil the old chain', 'Oil the new chain');

    expect(page.querySelector('del')?.textContent).toContain('old');
    expect(page.querySelector('ins')?.textContent).toContain('new');
  });

  it('says so when there is nothing to see', () => {
    mount('Oil the chain', 'Oil the chain');

    expect(screen.getByText('Both are the same')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('folds long parts without a change', async () => {
    mount(STORY.join('\n'), [...STORY, 'The end'].join('\n'));
    expect(screen.queryByText('Line 4')).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: '10 the same' }));

    expect((await screen.findAllByText('Line 4')).length).toBe(2);
  });

  it('goes from change to change, and around', async () => {
    const page = mount(
      STORY.join('\n'),
      ['The start', ...STORY, 'The end'].join('\n'),
    );
    const next = screen.getByRole('button', { name: 'Next change' });

    await userEvent.click(next);
    expect(page.querySelector('.current')?.textContent).toContain('The start');
    await userEvent.click(next);
    expect(page.querySelector('.current')?.textContent).toContain('The end');
    await userEvent.click(next);
    expect(page.querySelector('.current')?.textContent).toContain('The start');
  });

  function mount(before: string, after: string): HTMLElement {
    const texts = {
      beforeLabel: 'Before',
      afterLabel: 'After',
      addedLabel: 'New:',
      removedLabel: 'Gone:',
      previousLabel: 'Previous change',
      nextLabel: 'Next change',
      sameLabel: 'Both are the same',
    };
    const fixture = TestBed.createComponent(DiffView, {
      bindings: [
        inputBinding('before', () => before),
        inputBinding('after', () => after),
        inputBinding(
          'foldedText',
          () => (count: number) => `${count} the same`,
        ),
        ...Object.entries(texts).map(([name, text]) =>
          inputBinding(name, () => text),
        ),
      ],
    });
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }
});
