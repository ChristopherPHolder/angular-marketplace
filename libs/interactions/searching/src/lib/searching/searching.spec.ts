import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
  signal,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SearchingChoice } from '../searching';
import { Searching } from './searching';

describe(Searching, () => {
  it('searches after a pause, not for every letter', async () => {
    const { user, searched } = await mountSearch('as-you-type');

    await user.type(getField(), 'oak');
    expect(searched).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(250);
    expect(searched.mock.calls).toEqual([['oak']]);
  });

  it('waits for a second letter, except where one is a word', async () => {
    const { user, searched } = await mountSearch('as-you-type');

    await user.type(getField(), 'o');
    await vi.advanceTimersByTimeAsync(250);
    expect(searched).not.toHaveBeenCalled();

    await user.clear(getField());
    await user.type(getField(), '茶');
    await vi.advanceTimersByTimeAsync(250);
    expect(searched.mock.calls).toEqual([['茶']]);
  });

  it('searches at once with enter, and not a second time', async () => {
    const { user, searched } = await mountSearch('as-you-type');

    await user.type(getField(), 'oak{Enter}{Enter}');
    expect(searched.mock.calls).toEqual([['oak']]);

    await vi.advanceTimersByTimeAsync(1000);
    expect(searched).toHaveBeenCalledOnce();
  });

  it('searches for the same again after something else reset the results', async () => {
    const { user, searched, current } = await mountSearch('on-enter');
    await user.type(getField(), 'oak{Enter}');
    current.set('oak');
    await vi.advanceTimersByTimeAsync(20);

    current.set('');
    await vi.advanceTimersByTimeAsync(20);
    await user.type(getField(), '{Enter}');

    expect(searched.mock.calls).toEqual([['oak'], ['oak']]);
  });

  it('waits for enter, but clears at once', async () => {
    const { user, searched } = await mountSearch('on-enter');

    await user.type(getField(), 'oak');
    await vi.advanceTimersByTimeAsync(1000);
    expect(searched).not.toHaveBeenCalled();

    await user.keyboard('{Enter}');
    await user.clear(getField());
    expect(searched.mock.calls).toEqual([['oak'], ['']]);
  });

  it('opens the full-screen search with a click or enter', async () => {
    const { user, opened } = await mountSearch('full-screen');

    await user.tab();
    expect(opened).not.toHaveBeenCalled();

    await user.keyboard('{Enter}');
    await user.click(getField());
    expect(opened).toHaveBeenCalledTimes(2);
  });

  it('searches as you type once it is full-screen', async () => {
    const { user, searched, opened } = await mountSearch('full-screen', true);

    await user.type(getField(), 'oak');
    await vi.advanceTimersByTimeAsync(250);

    expect(searched.mock.calls).toEqual([['oak']]);
    expect(opened).not.toHaveBeenCalled();
  });

  const getField = () => screen.getByRole('searchbox', { name: 'Search' });

  async function mountSearch(choice: SearchingChoice, inFullScreen = false) {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    const searched = vi.fn<(search: string) => void>();
    const opened = vi.fn();
    const current = signal('');
    TestBed.createComponent(Search, {
      bindings: [
        inputBinding('choice', () => choice),
        inputBinding('inFullScreen', () => inFullScreen),
        inputBinding('current', current),
        outputBinding('searched', searched),
        outputBinding('opened', opened),
      ],
    });
    await vi.advanceTimersByTimeAsync(20);
    const user = userEvent.setup({
      delay: null,
      advanceTimers: vi.advanceTimersByTimeAsync,
    });
    return { user, searched, opened, current };
  }
});

@Component({
  selector: 'interaction-search',
  imports: [Searching],
  template: `<input
    aria-label="Search"
    [interactionSearching]="choice()"
    [inFullScreen]="inFullScreen()"
    [current]="current()"
    (searched)="searched.emit($event)"
    (opened)="opened.emit()"
  />`,
})
class Search {
  readonly choice = input.required<SearchingChoice>();
  readonly inFullScreen = input(false);
  readonly current = input('');
  readonly searched = output<string>();
  readonly opened = output();
}
