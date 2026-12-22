import { Component } from '@angular/core';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  mountTemplate,
  readPage,
  readPlaced,
} from '@marketplace/core/layout/testing';
import { ListAndDetail } from './list-and-detail';

describe(ListAndDetail, () => {
  it('places every slot once', async () => {
    mountTemplate(ListAndDetail, 'workspace', { contents: { main: Listing } });

    await expect
      .poll(readPlaced)
      .toEqual(['toolbar', 'navigation', 'main', 'detail']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountTemplate(ListAndDetail, 'workspace', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('folds the menu', async () => {
    mountTemplate(ListAndDetail, 'workspace', { contents: { main: Listing } });
    const button = await screen.findByRole('button', { name: 'Menu' });
    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(button);

    await expect.poll(() => button.getAttribute('aria-expanded')).toBe('false');
  });

  it('moves on to the detail of what was chosen, and back to the list', async () => {
    mountTemplate(ListAndDetail, 'workspace', { contents: { main: Listing } });
    const list = await screen.findByRole('button', { name: 'the main' });
    const host = list.closest('layout-workspace-list-and-detail');

    await userEvent.click(list);
    const back = screen.getByRole('button', { name: 'Back to the list' });
    await expect.poll(() => document.activeElement).toBe(back);
    expect(host?.className).toBe('reading');

    await userEvent.click(back);

    await expect.poll(() => host?.className).toBe('');
  });
});

@Component({
  selector: 'layout-listing',
  template: '<button type="button">the main</button>',
})
class Listing {}
