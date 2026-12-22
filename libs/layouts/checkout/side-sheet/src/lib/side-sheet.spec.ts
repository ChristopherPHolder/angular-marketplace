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
import { SideSheetDesktop } from './side-sheet-desktop/side-sheet-desktop';
import { readSideSheetOptions } from './side-sheet-options';
import { SideSheetPhone } from './side-sheet-phone/side-sheet-phone';
import { SideSheetSettings } from './side-sheet-settings/side-sheet-settings';
import { SideSheetSkeleton } from './side-sheet-skeleton/side-sheet-skeleton';

describe.each([
  ['phone', SideSheetPhone],
  ['desktop', SideSheetDesktop],
])('side-sheet on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the main', 'the progress', 'the summary', 'the trust']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('side-sheet options', () => {
  it('grows to the full height and back', async () => {
    mountLayout(SideSheetPhone, { tall: true });
    const grip = await screen.findByRole('button', { name: 'Full height' });
    expect(grip.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(grip);

    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('false');
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readSideSheetOptions({
        side: 'nonsense',
        backdrop: 'nonsense',
        tall: 'nonsense',
      }),
    ).toEqual({ side: 'end', backdrop: 'blur', tall: false });
  });
});

describe(SideSheetSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SideSheetSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Start with the full height on phones'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      tall: true,
    });
  });
});

describe(SideSheetSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SideSheetSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { progress, main, summary, trust } : { main },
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
