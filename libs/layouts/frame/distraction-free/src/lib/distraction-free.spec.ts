import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { DistractionFreeDesktop } from './distraction-free-desktop/distraction-free-desktop';
import { readDistractionFreeOptions } from './distraction-free-options';
import { DistractionFreePhone } from './distraction-free-phone/distraction-free-phone';
import { DistractionFreeSettings } from './distraction-free-settings/distraction-free-settings';
import { DistractionFreeSkeleton } from './distraction-free-skeleton/distraction-free-skeleton';

describe.each([
  ['phone', DistractionFreePhone],
  ['desktop', DistractionFreeDesktop],
])('distraction-free on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual([
        'the aside',
        'the footer',
        'the header',
        'the main',
        'the navigation',
      ]);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('distraction-free options', () => {
  it('puts the menu at the end of the page instead of behind a button', async () => {
    mountLayout(DistractionFreeDesktop, { menu: 'footer' });

    const footer = await screen.findByRole('contentinfo');
    expect(within(footer).getByText('the navigation')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readDistractionFreeOptions({ width: 'nonsense', menu: 'nonsense' }),
    ).toEqual({ width: 'narrow', menu: 'corner' });
  });
});

describe(DistractionFreeSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DistractionFreeSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Page width'),
      'medium',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      width: 'medium',
    });
  });
});

describe(DistractionFreeSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DistractionFreeSkeleton, {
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
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full()
            ? { header, navigation, main, aside, footer }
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
