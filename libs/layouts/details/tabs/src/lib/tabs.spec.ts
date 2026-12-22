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

    await expect
      .poll(readSlots)
      .toBe('media summary actions main side related');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('opens the chosen tab first and moves on with the arrow keys', async () => {
    mountPage({ first: 'side' });
    const tab = await screen.findByRole('tab', { name: 'Good to know' });
    await expect.poll(() => tab.getAttribute('aria-selected')).toBe('true');

    await userEvent.click(tab);
    await userEvent.keyboard('{ArrowRight}');

    const similar = screen.getByRole('tab', { name: 'Similar' });
    await expect.poll(() => similar.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(similar);
    expect(screen.getByRole('tabpanel').textContent).toBe('the related');
  });
});

describe(TabsSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(TabsSettings, {
      bindings: [
        inputBinding('options', () => ({
          first: 'nonsense',
          list: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Open first'),
      'side',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      first: 'side',
      list: 'top',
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
    <ng-template #media><p>the media</p></ng-template>
    <ng-template #summary><p>the summary</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #side><p>the side</p></ng-template>
    <ng-template #related><p>the related</p></ng-template>
    <ng-template #actions><p>the actions</p></ng-template>
    <layout-details-tabs
      [options]="options()"
      [slots]="
        full()
          ? {
              media: { content: media },
              summary: { content: summary },
              main: { content: main },
              side: { content: side },
              related: { content: related },
              actions: { content: actions },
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
