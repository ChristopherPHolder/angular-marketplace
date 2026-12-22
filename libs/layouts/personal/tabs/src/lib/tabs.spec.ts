import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { TabsSettings } from './tabs-settings/tabs-settings';
import { TabsSkeleton } from './tabs-skeleton/tabs-skeleton';
import { Tabs } from './tabs/tabs';

describe(Tabs, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main side');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('moves the tabs close to the thumb', async () => {
    mountPage({ tabsAt: 'bottom' });

    const host = (
      await screen.findByRole('navigation', { name: 'Your account' })
    ).closest<HTMLElement>('layout-personal-tabs');

    await expect.poll(() => host?.dataset['tabsAt']).toBe('bottom');
  });
});

describe(TabsSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TabsSettings, {
      bindings: [
        inputBinding('options', () => ({
          tabsAt: 'nonsense',
          side: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Where the tabs are on phones'),
      'bottom',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      tabsAt: 'bottom',
      side: 'beside',
    });
  });
});

describe(TabsSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(TabsSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Tabs],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <layout-personal-tabs
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              side: { content: side },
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
