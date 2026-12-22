import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LinkHubSettings } from './link-hub-settings/link-hub-settings';
import { LinkHubSkeleton } from './link-hub-skeleton/link-hub-skeleton';
import { LinkHub } from './link-hub/link-hub';

describe(LinkHub, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('hero main extra footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the extra part above the links', async () => {
    mountPage({ extraFirst: true });

    const host = (await screen.findByText('the extra')).closest(
      'layout-landing-link-hub',
    );

    await expect.poll(() => host?.className).toBe('extra-first');
  });
});

describe(LinkHubSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(LinkHubSettings, {
      bindings: [
        inputBinding('options', () => ({
          extraFirst: 'nonsense',
          backdrop: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Put the extra part above the links',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      extraFirst: true,
      backdrop: 'glow',
    });
  });
});

describe(LinkHubSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(LinkHubSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [LinkHub],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-landing-link-hub
      [options]="options()"
      [slots]="
        full()
          ? {
              hero: { content: hero },
              main: { content: main },
              extra: { content: extra },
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
