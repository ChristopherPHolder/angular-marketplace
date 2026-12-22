import {
  Component,
  TemplateRef,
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
import { Drawer } from './drawer';
import { readDrawerOptions } from '../drawer-options';
import { DrawerSettings } from '../drawer-settings/drawer-settings';

describe(Drawer, () => {
  it('opens with its widgets, and gives the focus back on Escape', async () => {
    mountDrawer(['filters', 'sorting']);
    const trigger = await screen.findByRole('button', { name: 'filters' });
    expect(screen.queryByRole('dialog')).toBeNull();

    await userEvent.click(trigger);
    const drawer = await screen.findByRole('dialog', { name: 'filters' });
    expect(drawer.contains(screen.getByText('About filters'))).toBe(true);
    expect(drawer.contains(screen.getByText('About sorting'))).toBe(true);
    await expect.poll(() => drawer.contains(document.activeElement)).toBe(true);
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('has its widgets in the page before it opens, and after', async () => {
    mountDrawer(['filters'], { label: 'Refine' });
    const filters = await screen.findByText('About filters');

    await userEvent.click(screen.getByRole('button', { name: 'Refine' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByText('About filters')).toBe(filters);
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

  function mountDrawer(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [Drawer],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-drawer [items]="items()" [options]="options()" />
  `,
})
class Page {
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `item-${index}`,
      label: this.labels()[index],
      content,
    })),
  );
}
