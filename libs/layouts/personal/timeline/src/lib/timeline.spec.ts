import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { TimelineDesktop } from './timeline-desktop/timeline-desktop';
import { readTimelineOptions } from './timeline-options';
import { TimelinePhone } from './timeline-phone/timeline-phone';
import { TimelineSettings } from './timeline-settings/timeline-settings';
import { TimelineSkeleton } from './timeline-skeleton/timeline-skeleton';

describe.each([
  ['phone', TimelinePhone],
  ['desktop', TimelineDesktop],
])('timeline on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the header', 'the main', 'the navigation', 'the side']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('timeline options', () => {
  it('leaves out the mark for today', async () => {
    mountLayout(TimelineDesktop, { now: false });

    expect(await screen.findByText('the main')).toBeTruthy();
    expect(screen.queryByText('Today')).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(readTimelineOptions({ line: 'nonsense', now: 'nonsense' })).toEqual({
      line: 'middle',
      now: true,
    });
  });
});

describe(TimelineSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TimelineSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(await screen.findByLabelText('Mark the present'));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      now: false,
    });
  });
});

describe(TimelineSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TimelineSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { header, navigation, main, side } : { main },
        }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountLayout(
  layout: Type<unknown>,
  options: Options = {},
  full = true,
) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    getSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent)
        .sort(),
  };
}
