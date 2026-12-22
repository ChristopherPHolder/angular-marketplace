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
import { TwoColumnsDesktop } from './two-columns-desktop/two-columns-desktop';
import { readTwoColumnsOptions } from './two-columns-options';
import { TwoColumnsPhone } from './two-columns-phone/two-columns-phone';
import { TwoColumnsSettings } from './two-columns-settings/two-columns-settings';
import { TwoColumnsSkeleton } from './two-columns-skeleton/two-columns-skeleton';

describe.each([
  ['phone', TwoColumnsPhone],
  ['desktop', TwoColumnsDesktop],
])('two-columns on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the actions',
        'the main',
        'the media',
        'the related',
        'the side',
        'the summary',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('two-columns options', () => {
  it('puts the buttons under the summary instead of into a bar', async () => {
    const { getSlots } = mountLayout(TwoColumnsPhone, { actions: 'inline' });

    await expect.poll(() => getSlots().length).toBe(6);
    const [actions, main] = [
      screen.getByText('the actions'),
      screen.getByText('the main'),
    ];
    expect(actions.compareDocumentPosition(main)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readTwoColumnsOptions({ media: 'nonsense', actions: 'nonsense' }),
    ).toEqual({ media: 'even', actions: 'bar' });
  });
});

describe(TwoColumnsSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TwoColumnsSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Width of the pictures'),
      'wide',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      media: 'wide',
    });
  });
});

describe(TwoColumnsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TwoColumnsSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { media, summary, main, side, related, actions }
            : { main },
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
