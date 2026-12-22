import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { LayoutItem, LayoutSlots, Only } from '@marketplace/core/layout/util';
import {
  mountArrangement,
  mountTemplate,
  readPage,
  readPlaced,
  readVisible,
} from './mount-layout';

describe(mountTemplate, () => {
  it('fills every slot of the kind, or the ones it is told to', async () => {
    mountTemplate(Reversed, 'personal');
    await expect
      .poll(readPlaced)
      .toEqual(['side', 'main', 'navigation', 'header']);

    TestBed.resetTestingModule();
    mountTemplate(Reversed, 'personal', { filled: ['main'] });

    await expect.poll(readPage).toBe('the main');
  });

  it('puts something of your own in a slot', async () => {
    mountTemplate(Reversed, 'personal', { contents: { main: Search } });

    expect(await screen.findByRole('searchbox')).toBeTruthy();
    expect(readPlaced()).toEqual(['side', 'navigation', 'header']);
  });
});

describe(mountArrangement, () => {
  it('has an item for each name, with the options of the market', async () => {
    mountArrangement(FirstOnly, ['story', 'size'], {
      options: { title: 'Read this' },
    });

    await expect.poll(readPlaced).toEqual(['story', 'size']);
    expect(readVisible()).toEqual(['story']);
    expect(screen.getByRole('heading').textContent).toBe('Read this');
  });

  it('is a phone until the test is over', async () => {
    const hasWidget = (name: string) =>
      screen.queryByRole('button', { name }) !== null;
    mountArrangement(FirstOnly, ['map', 'story'], {
      only: { map: 'desktop' },
      screen: 'phone',
    });

    await expect.poll(() => hasWidget('story')).toBe(true);
    expect(hasWidget('map')).toBe(false);
    expect(matchMedia('(width < 48rem)').matches).toBe(true);
    TestBed.resetTestingModule();

    expect(window.matchMedia).toBeUndefined();
  });
});

@Component({
  selector: 'core-reversed',
  imports: [NgTemplateOutlet],
  template: `
    @for (name of ['side', 'main', 'navigation', 'header']; track name) {
      <ng-container [ngTemplateOutlet]="slots()[name]?.content" />
    }
  `,
})
class Reversed {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input({});
}

@Component({
  selector: 'core-first-only',
  imports: [NgTemplateOutlet, Only],
  template: `
    <h2>{{ options().title }}</h2>
    @for (item of items(); track item.id) {
      <button type="button" [coreOnly]="item.only">{{ item.label }}</button>
      <div [hidden]="$index > 0">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
})
class FirstOnly {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<{ readonly title?: string }>({});
}

@Component({ selector: 'core-search', template: '<input type="search" />' })
class Search {}
