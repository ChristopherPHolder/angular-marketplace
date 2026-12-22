import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PagePreview } from './page-preview';

const HOME = { label: 'Home', path: '' };
const SEARCH = { label: 'Search', path: 'search/results' };
const LISTING = { label: 'Listing', path: 'listing/details/demo:1' };

describe(PagePreview, () => {
  it('opens the page somebody chooses, and stays there', async () => {
    const pages = signal([HOME, SEARCH]);
    TestBed.createComponent(PagePreview, {
      bindings: [
        inputBinding('market', () => 'sneakers'),
        inputBinding('pages', pages),
      ],
    });
    await expect.poll(readAddress).toBe('/sneakers?preview');

    await userEvent.click(screen.getByRole('radio', { name: 'Search' }));
    await expect.poll(readAddress).toBe('/sneakers/search/results?preview');
    pages.set([HOME, SEARCH, LISTING]);

    await screen.findByRole('radio', { name: 'Listing' });
    expect(readAddress()).toBe('/sneakers/search/results?preview');
  });

  const readAddress = () =>
    screen.getByTitle('Preview of the market').getAttribute('src');
});
