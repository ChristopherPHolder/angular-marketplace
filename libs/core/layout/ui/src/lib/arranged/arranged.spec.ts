import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { LayoutItem, LayoutRegistry } from '@marketplace/core/layout/util';
import { Arranged } from './arranged';

describe(Arranged, () => {
  it('gives the arrangement every item, with its name', async () => {
    mount('tabs');

    await expect
      .poll(() => screen.queryAllByRole('listitem').map(readWords))
      .toEqual(['Size: 42', 'Color: Red']);
  });

  it('puts them below each other when there is no such arrangement', async () => {
    mount('nobody-knows-it');

    expect(await screen.findByText('42')).toBeTruthy();
    expect(screen.getByText('Red')).toBeTruthy();
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  const readWords = ({ textContent }: HTMLElement) =>
    textContent.replace(/\s+/g, ' ').trim();

  function mount(like: string) {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: LayoutRegistry,
          useValue: {
            find: () => undefined,
            load: async (_, name) => {
              if (name !== 'tabs') throw new Error('Nobody knows it');
              return Named;
            },
          } satisfies LayoutRegistry,
        },
      ],
    });
    TestBed.createComponent(Page).componentInstance.like.set(like);
  }

  @Component({
    imports: [NgTemplateOutlet],
    template: `<ul>
      @for (item of items(); track item.id) {
        <li>
          {{ item.label }}: <ng-container [ngTemplateOutlet]="item.content" />
        </li>
      }
    </ul>`,
  })
  class Named {
    readonly items = input.required<readonly LayoutItem[]>();
    readonly options = input<unknown>();
  }

  @Component({
    imports: [Arranged],
    template: `<core-arranged [like]="like()" [items]="items">
      <ng-template let-item
        ><b>{{ item.value }}</b></ng-template
      >
    </core-arranged>`,
  })
  class Page {
    readonly like = signal('');
    readonly items = [
      { id: 'a', label: 'Size', value: '42' },
      { id: 'b', label: 'Color', value: 'Red' },
    ];
  }
});
