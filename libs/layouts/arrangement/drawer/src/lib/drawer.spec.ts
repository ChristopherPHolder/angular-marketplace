import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  Type,
  computed,
  input,
  inputBinding,
  outputBinding,
  viewChildren,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { DrawerDesktop } from './drawer-desktop/drawer-desktop';
import { readDrawerOptions } from './drawer-options';
import { DrawerPhone } from './drawer-phone/drawer-phone';
import { DrawerSettings } from './drawer-settings/drawer-settings';

describe('Drawer', () => {
  it.each([DrawerPhone, DrawerDesktop])(
    'opens with its widgets, and gives the focus back on Escape',
    async (layout) => {
      mountDrawer(layout, ['filters', 'sorting']);
      const trigger = await screen.findByRole('button', { name: 'filters' });

      await userEvent.click(trigger);
      const drawer = await screen.findByRole('dialog', { name: 'filters' });
      await expect
        .poll(getVisibleTexts)
        .toEqual(['About filters', 'About sorting']);
      expect(drawer.contains(document.activeElement)).toBe(true);
      await userEvent.keyboard('{Escape}');

      await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
      expect(document.activeElement).toBe(trigger);
    },
  );

  it('loads nothing before it opens, and keeps it after closing', async () => {
    mountDrawer(DrawerDesktop, ['filters'], { label: 'Refine' });
    const trigger = await screen.findByRole('button', { name: 'Refine' });
    expect(getVisibleTexts()).toEqual([]);

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText('About filters')).toBeTruthy();
  });

  it('keeps the focus inside while it is open', async () => {
    mountDrawer(DrawerPhone, ['filters']);
    await userEvent.click(
      await screen.findByRole('button', { name: 'filters' }),
    );
    expect(getFocusedName()).toBe('Make larger');

    await userEvent.tab({ shift: true });
    expect(getFocusedName()).toBe('Close');
    await userEvent.tab();

    expect(getFocusedName()).toBe('Make larger');
  });

  it('gets larger with a tap on the handle, for people who cannot pull', async () => {
    mountDrawer(DrawerPhone, ['filters']);
    await userEvent.click(
      await screen.findByRole('button', { name: 'filters' }),
    );

    await userEvent.click(screen.getByRole('button', { name: 'Make larger' }));

    expect(
      await screen.findByRole('button', { name: 'Make smaller' }),
    ).toBeTruthy();
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ side: 'start' });

    await userEvent.type(
      await screen.findByLabelText(/^Text on the button/),
      'Refine ',
    );
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      side: 'start',
      label: 'Refine',
    });
    expect(readDrawerOptions({ label: 7, width: 'huge' })).toEqual({
      label: '',
      side: 'end',
      width: 'medium',
      phoneHeight: 'half',
    });
  });

  function getFocusedName() {
    return document.activeElement?.getAttribute('aria-label');
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountDrawer(
    layout: Type<unknown>,
    labels: readonly string[],
    options: Options = {},
  ) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('layout', () => layout),
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DrawerSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return { optionsChange };
  }
});

@Component({
  selector: 'layout-page',
  imports: [NgComponentOutlet],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: { items: items(), options: options() }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
