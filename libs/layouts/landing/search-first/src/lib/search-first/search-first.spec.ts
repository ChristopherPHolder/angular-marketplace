import { Component } from '@angular/core';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { SearchFirst } from './search-first';

describe(SearchFirst, () => {
  it('places every slot once', async () => {
    mountTemplate(SearchFirst, 'landing', { contents: { hero: Search } });

    await expect.poll(readPlaced).toEqual(['hero', 'main', 'extra', 'footer']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(SearchFirst, 'landing', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('goes to the search with /, but not while somebody types', async () => {
    mountTemplate(SearchFirst, 'landing', { contents: { hero: Search } });
    const search = await screen.findByRole('searchbox');

    await userEvent.keyboard('/');
    expect(document.activeElement).toBe(search);

    await userEvent.keyboard('and/or');
    expect(search).toHaveProperty('value', 'and/or');
  });

  it('mentions the shortcut only when it works', async () => {
    mountTemplate(SearchFirst, 'landing', {
      options: { shortcut: false },
      contents: { hero: Search },
    });

    await screen.findByText('the hero');

    await expect
      .poll(() => screen.queryByText('Press / to search from anywhere'))
      .toBeNull();
  });
});

@Component({
  selector: 'layout-search',
  template: '<p>the hero</p><input type="search" />',
})
class Search {}
