import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, RouterLink, provideRouter } from '@angular/router';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OpenedHere, OpeningChoice } from '../opening-a-listing';
import { Opening } from './opening';

describe(Opening, () => {
  it('leaves going to the page to the link', async () => {
    const { getUrl, opened } = await mountCard('go-to-the-page');

    await userEvent.click(getLink());

    await expect.poll(getUrl).toBe('/oak-table');
    expect(opened()).toEqual([]);
  });

  it('stays here when the market wants a side panel', async () => {
    const { getUrl, opened } = await mountCard('side-panel');
    expect(getLink().ariaHasPopup).toBe('dialog');

    await userEvent.click(getLink());

    expect(opened()).toEqual(['side-panel']);
    expect(getUrl()).toBe('/');
  });

  it('opens a new tab without leaving this one', async () => {
    const { getUrl, opened } = await mountCard('new-tab');
    await expect.poll(() => getLink().getAttribute('target')).toBe('_blank');

    await userEvent.click(getLink());

    expect(opened()).toEqual([]);
    expect(getUrl()).toBe('/');
  });

  it('leaves a click with ctrl to the browser', async () => {
    const { opened } = await mountCard('quick-view');

    const user = userEvent.setup();
    await user.keyboard('{Control>}');
    await user.click(getLink());

    expect(opened()).toEqual([]);
  });

  it('does not open for a button on the card', async () => {
    const { opened } = await mountCard('quick-view');

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(opened()).toEqual([]);
  });

  it('says whether the details show', async () => {
    await mountCard('expand-in-place');
    expect(getLink().ariaExpanded).toBe('false');

    await userEvent.click(getLink());

    await expect.poll(() => getLink().ariaExpanded).toBe('true');
  });

  const getLink = () => screen.getByRole('link', { name: /Oak table/ });

  async function mountCard(choice: OpeningChoice) {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', children: [] }])],
    });
    TestBed.inject(MarketStore).use(
      mergeConfiguration({ interactions: { 'opening-a-listing': choice } }),
    );
    const { componentInstance } = TestBed.createComponent(Card);
    await expect.poll(() => getLink().getAttribute('href')).toBe('/oak-table');
    const router = TestBed.inject(Router);
    return { opened: componentInstance.opened, getUrl: () => router.url };
  }
});

@Component({
  selector: 'interaction-card',
  imports: [Opening, RouterLink],
  template: `<a
    routerLink="/oak-table"
    interactionOpening
    [expanded]="opened().length > 0"
    (opened)="open($event)"
    >Oak table <button type="button">Save</button></a
  >`,
})
class Card {
  readonly opened = signal<OpenedHere[]>([]);

  protected open(way: OpenedHere) {
    this.opened.update((opened) => [...opened, way]);
  }
}
