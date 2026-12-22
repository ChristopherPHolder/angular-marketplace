import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { EmbeddedSettings } from './embedded-settings/embedded-settings';
import { EmbeddedSkeleton } from './embedded-skeleton/embedded-skeleton';
import { Embedded } from './embedded/embedded';

describe(Embedded, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('shows the menu as a row', async () => {
    mountPage({ menu: 'row' });

    const menu = await screen.findByRole('navigation', { name: 'Main menu' });
    expect(menu.textContent).toBe('the navigation');
    expect(screen.queryByText('Menu')).toBeNull();
  });
});

describe(EmbeddedSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(EmbeddedSettings, {
      bindings: [
        inputBinding('options', () => ({ menu: 'nonsense', edge: 'nonsense' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(await screen.findByLabelText('Menu'), 'row');

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      menu: 'row',
      edge: 'card',
    });
  });
});

describe(EmbeddedSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(EmbeddedSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Embedded],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-embedded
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
