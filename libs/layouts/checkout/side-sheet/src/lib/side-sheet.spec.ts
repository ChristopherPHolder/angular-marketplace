import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SideSheetSettings } from './side-sheet-settings/side-sheet-settings';
import { SideSheetSkeleton } from './side-sheet-skeleton/side-sheet-skeleton';
import { SideSheet } from './side-sheet/side-sheet';

describe(SideSheet, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('trust progress main summary');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('grows to the full height and back', async () => {
    mountPage({ tall: true });
    const grip = await screen.findByRole('button', { name: 'Full height' });
    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('true');

    await userEvent.click(grip);

    await expect.poll(() => grip.getAttribute('aria-expanded')).toBe('false');
  });
});

describe(SideSheetSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SideSheetSettings, {
      bindings: [
        inputBinding('options', () => ({
          side: 'nonsense',
          backdrop: 'nonsense',
          tall: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with the full height on phones',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'end',
      backdrop: 'blur',
      tall: true,
    });
  });
});

describe(SideSheetSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SideSheetSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SideSheet],
  template: `
    <ng-template #progress><p>the progress</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #trust><p>the trust</p></ng-template>
    <layout-checkout-side-sheet
      [options]="options()"
      [slots]="
        full()
          ? {
              progress: { content: progress },
              main: { content: main },
              summary: { content: summary },
              trust: { content: trust },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
