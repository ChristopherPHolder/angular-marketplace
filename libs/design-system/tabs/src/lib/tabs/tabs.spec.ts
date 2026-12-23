import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Tab } from '../tab/tab';
import { Tabs } from './tabs';

describe(Tabs, () => {
  it('opens the first tab by itself', async () => {
    mountTabs();

    await expect.poll(getOpenPanel).toBe('A light shoe for long runs.');
  });

  it('opens the tab someone clicks', async () => {
    const { selected } = mountTabs();

    await userEvent.click(await screen.findByRole('tab', { name: 'Fit' }));

    await expect.poll(getOpenPanel).toBe('True to size.');
    expect(selected()).toBe('fit');
  });

  it('moves with the arrow keys, past a disabled tab and around the end', async () => {
    mountTabs();
    (await screen.findByRole('tab', { name: 'Description' })).focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(document.activeElement?.textContent?.trim()).toBe('Fit');

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect.poll(getOpenPanel).toBe('A light shoe for long runs.');
  });

  it('is one stop for the tab key', async () => {
    mountTabs();
    (await screen.findByRole('tab', { name: 'Description' })).focus();

    await userEvent.tab();

    expect(document.activeElement).toBe(screen.getByRole('tabpanel'));
  });

  it('creates a template only when its tab opens, and keeps it', async () => {
    const { selected } = mountTabs();
    await screen.findByRole('tab', { name: 'Reviews 12' });
    expect(screen.queryByText('Great grip.')).toBeNull();

    selected.set('reviews');
    await expect.poll(getOpenPanel).toBe('Great grip.');
    selected.set('fit');

    await expect.poll(getOpenPanel).toBe('True to size.');
    expect(screen.queryByText('Great grip.')).not.toBeNull();
  });

  it('scrolls to the open tab where not all of them fit', async () => {
    const { selected } = mountTabs();
    await screen.findByRole('tab', { name: 'Reviews 12' });
    const list = screen.getByRole('tablist');
    // jsdom has no layout: the list is 100 wide, with "Reviews" outside of it.
    Object.defineProperties(list, {
      clientWidth: { get: () => 100 },
      scrollWidth: { get: () => 400 },
    });
    list.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    screen.getByRole('tab', { name: 'Description' }).getBoundingClientRect =
      () => new DOMRect(20, 0, 60, 40);
    screen.getByRole('tab', { name: 'Reviews 12' }).getBoundingClientRect =
      () => new DOMRect(200, 0, 60, 40);
    fireEvent.scroll(list);

    selected.set('reviews');

    await expect.poll(() => list.scrollLeft).toBe(180);
  });

  it('opens the right one of a list that comes from data', async () => {
    TestBed.createComponent(TabsFromData);

    await expect.poll(getOpenPanel).toBe('About fit');
  });
});

@Component({
  imports: [Tabs, Tab],
  template: `
    <ds-tabs label="About this shoe" selected="fit">
      @for (name of ['size', 'fit', 'care']; track name) {
        <ds-tab [value]="name" [label]="name">About {{ name }}</ds-tab>
      }
    </ds-tabs>
  `,
})
class TabsFromData {}

@Component({
  imports: [Tabs, Tab],
  template: `
    <ds-tabs label="About this shoe" [(selected)]="selected">
      <ds-tab value="description" label="Description">
        A light shoe for long runs.
      </ds-tab>
      <ds-tab value="history" label="History" disabled>None yet.</ds-tab>
      <ds-tab value="fit" label="Fit">True to size.</ds-tab>
      <ds-tab value="reviews" label="Reviews" badge="12">
        <ng-template>Great grip.</ng-template>
      </ds-tab>
    </ds-tabs>
  `,
})
class TabsHost {
  readonly selected = signal<string | undefined>(undefined);
}

function mountTabs() {
  return TestBed.createComponent(TabsHost).componentInstance;
}

function getOpenPanel() {
  return screen.getByRole('tabpanel').textContent?.trim();
}
