import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { LayoutRegistry, LayoutSlots } from '@marketplace/core/layout/util';
import { Slot } from '../slot/slot';
import { FrameLayout } from './frame-layout';

describe(FrameLayout, () => {
  it("draws the market's frame, with the options it chose", async () => {
    mountFrame({ menu: 'footer' });

    const frame = await screen.findByTestId('frame');
    expect(frame.textContent).toContain('The page');
    expect(frame.dataset['menu']).toBe('footer');
  });

  it('hands over nothing when the market chose nothing', async () => {
    mountFrame({});

    expect((await screen.findByTestId('frame')).dataset).not.toHaveProperty(
      'menu',
    );
  });

  function mountFrame(frameOptions: Readonly<Record<string, unknown>>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(
          marketMother.sneakers({ frame: 'distraction-free', frameOptions }),
        ),
        {
          provide: LayoutRegistry,
          useValue: {
            find: (kind, name) =>
              kind === 'frame' && name === 'distraction-free'
                ? DistractionFree
                : undefined,
            load: () => Promise.reject(new Error('No layouts here')),
          } satisfies LayoutRegistry,
        },
      ],
    });
    TestBed.createComponent(App);
  }

  @Component({
    imports: [FrameLayout, Slot],
    template: `<core-frame-layout>
      <ng-template coreSlot="main">The page</ng-template>
    </core-frame-layout>`,
  })
  class App {}

  @Component({
    imports: [NgTemplateOutlet],
    template: `<div data-testid="frame" [attr.data-menu]="options()['menu']">
      <ng-container [ngTemplateOutlet]="slots()['main']?.content ?? null" />
    </div>`,
  })
  class DistractionFree {
    readonly slots = input<LayoutSlots>({});
    readonly options = input<Readonly<Record<string, unknown>>>({});
  }
});
