import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { SplitScreenSettings } from './split-screen-settings/split-screen-settings';
import { SplitScreenSkeleton } from './split-screen-skeleton/split-screen-skeleton';
import { SplitScreen } from './split-screen/split-screen';

describe(SplitScreen, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main footer aside');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('starts at the chosen share and moves with the arrow keys', async () => {
    mountPage({ share: 40 });
    const line = await screen.findByRole('separator');
    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('40');

    line.focus();
    await userEvent.keyboard('{ArrowRight}');

    await expect.poll(() => line.getAttribute('aria-valuenow')).toBe('45');
  });

  it('has no line to drag without a second half', async () => {
    mountPage({}, { full: false });

    await screen.findByRole('main');

    expect(screen.queryByRole('separator')).toBeNull();
  });
});

describe(SplitScreenSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(SplitScreenSettings, {
      bindings: [
        inputBinding('options', () => ({
          share: 7000,
          asideFirst: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Put the second half first' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      share: 50,
      asideFirst: true,
    });
  });
});

describe(SplitScreenSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(SplitScreenSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [SplitScreen],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-split-screen
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              aside: { content: aside },
              footer: { content: footer },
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
