import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { ListItem } from '../list-item/list-item';
import { ListItemLink } from '../list-item-link/list-item-link';
import { List } from './list';

describe(List, () => {
  it('is announced with its name and number of items', async () => {
    TestBed.createComponent(Conversations);

    const list = await screen.findByRole('list', { name: 'Conversations' });

    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  });

  it('keeps start, text, detail and end in reading order', async () => {
    TestBed.createComponent(Conversations);

    const [first] = await screen.findAllByRole('listitem');

    expect(first.textContent.replace(/\s+/g, ' ').trim()).toBe(
      'MK Mika Kranz Is it still available? 9:41',
    );
  });

  it('says which item is open', async () => {
    TestBed.createComponent(Conversations);

    const items = await screen.findAllByRole('listitem');

    await expect
      .poll(() => items.map((item) => item.getAttribute('aria-current')))
      .toEqual([null, 'true']);
  });

  it('keeps a link a link', async () => {
    TestBed.createComponent(Conversations);

    const link = await screen.findByRole('link', { name: 'Mika Kranz' });

    expect(link.getAttribute('href')).toBe('/messages/1');
  });
});

@Component({
  imports: [List, ListItem, ListItemLink],
  template: `
    <ds-list label="Conversations">
      <ds-list-item>
        <span slot="end">9:41</span>
        <span slot="detail">Is it still available? </span>
        <span slot="start">MK </span>
        <a dsListItemLink href="/messages/1">Mika Kranz </a>
      </ds-list-item>
      <ds-list-item [selected]="true">Ola Berg</ds-list-item>
    </ds-list>
  `,
})
class Conversations {}
