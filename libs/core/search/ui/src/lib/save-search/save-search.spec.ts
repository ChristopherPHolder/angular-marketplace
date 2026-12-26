import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { SaveSearch } from './save-search';

describe(SaveSearch, () => {
  it('saves what is asked for now', async () => {
    const { actions, search } = mountSaveSearch('q=lamp');
    search.set('q=desk');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save this search' }),
    );

    expect(actions.ran()).toEqual([
      { name: 'search.save', params: { query: 'q=desk' } },
    ]);
  });

  it('says that it is saved', async () => {
    const { actions } = mountSaveSearch('q=lamp');

    actions.setOn('search.save');

    expect(await screen.findByRole('button', { name: 'Saved' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('is not there while nobody asks for anything', async () => {
    mountSaveSearch('');
    await TestBed.inject(ActionsFake);

    expect(screen.queryByRole('button')).toBeNull();
  });

  function mountSaveSearch(query: string) {
    TestBed.configureTestingModule({ providers: [provideActionsFake()] });
    const search = signal(query);
    TestBed.createComponent(SaveSearch, {
      bindings: [inputBinding('search', search)],
    });
    return { search, actions: TestBed.inject(ActionsFake) };
  }
});
