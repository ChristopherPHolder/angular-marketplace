import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { BottomTabsSettings } from './bottom-tabs-settings/bottom-tabs-settings';
import { BottomTabsSkeleton } from './bottom-tabs-skeleton/bottom-tabs-skeleton';
import { BottomTabs } from './bottom-tabs/bottom-tabs';

describe(BottomTabs, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('navigation header main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('tucks the tabs away on the way down and brings them back on the way up', async () => {
    mountPage({ hideOnScroll: true });
    const tabs = await screen.findByRole('navigation', { name: 'Main menu' });

    scrollTo(500);
    await expect.poll(() => tabs.className).toBe('tucked');

    scrollTo(300);
    await expect.poll(() => tabs.className).toBe('');
  });

  function scrollTo(scrollY: number) {
    vi.stubGlobal('scrollY', scrollY);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));
  }
});

describe(BottomTabsSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(BottomTabsSettings, {
      bindings: [
        inputBinding('options', () => ({
          bar: 'nonsense',
          rail: 'nonsense',
          hideOnScroll: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Hide the tab bar on the way down',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      bar: 'floating',
      rail: 'start',
      hideOnScroll: true,
    });
  });
});

describe(BottomTabsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(BottomTabsSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [BottomTabs],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-bottom-tabs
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
