import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { KioskSettings } from './kiosk-settings/kiosk-settings';
import { KioskSkeleton } from './kiosk-skeleton/kiosk-skeleton';
import { Kiosk } from './kiosk/kiosk';

describe(Kiosk, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('scrolls most of a page with the large buttons', async () => {
    const scrollBy = vi.fn();
    HTMLElement.prototype.scrollBy = scrollBy;
    onTestFinished(
      () => void Reflect.deleteProperty(HTMLElement.prototype, 'scrollBy'),
    );
    mountPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Scroll down' }),
    );

    expect(scrollBy).toHaveBeenCalledOnce();
  });

  it('leaves out the scroll buttons', async () => {
    mountPage({ scrollButtons: false });

    await screen.findByText('the main');

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Scroll down' }))
      .toBeNull();
  });
});

describe(KioskSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(KioskSettings, {
      bindings: [
        inputBinding('options', () => ({
          scrollButtons: 'nonsense',
          size: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Large buttons to scroll' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      scrollButtons: false,
      size: 'large',
    });
  });
});

describe(KioskSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(KioskSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Kiosk],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-kiosk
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
