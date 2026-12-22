import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { ImmersiveSettings } from './immersive-settings/immersive-settings';
import { ImmersiveSkeleton } from './immersive-skeleton/immersive-skeleton';
import { Immersive } from './immersive/immersive';

describe(Immersive, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('turns a clear header solid once somebody scrolls', async () => {
    mountPage();
    const header = await screen.findByRole('banner');
    expect(header.className).toBe('');

    vi.stubGlobal('scrollY', 200);
    onTestFinished(() => void vi.unstubAllGlobals());
    window.dispatchEvent(new Event('scroll'));

    await expect.poll(() => header.className).toBe('solid');
  });

  it('starts with the extra panel open', async () => {
    mountPage({ asideOpen: true });

    const panel = await screen.findByRole<HTMLDetailsElement>('group');

    await expect.poll(() => panel.open).toBe(true);
  });
});

describe(ImmersiveSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(ImmersiveSettings, {
      bindings: [
        inputBinding('options', () => ({
          header: 'nonsense',
          asideOpen: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', {
        name: 'Start with the extra panel open',
      }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      header: 'clear',
      asideOpen: true,
    });
  });
});

describe(ImmersiveSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(ImmersiveSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Immersive],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-immersive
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
