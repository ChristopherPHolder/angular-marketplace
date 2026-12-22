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
import { SidebarDesktop } from './sidebar-desktop/sidebar-desktop';
import { readSidebarOptions } from './sidebar-options';
import { SidebarPhone } from './sidebar-phone/sidebar-phone';
import { SidebarSettings } from './sidebar-settings/sidebar-settings';
import { SidebarSkeleton } from './sidebar-skeleton/sidebar-skeleton';

describe('Sidebar', () => {
  it('folds what was beside the main part on a phone', async () => {
    mountSidebar(SidebarPhone, ['listing', 'price', 'seller']);

    await expect.poll(getOpenLabels).toEqual([]);
    expect(getTexts()).toEqual([
      'About listing',
      'About price',
      'About seller',
    ]);

    await userEvent.click(screen.getByText('seller'));

    await expect.poll(getOpenLabels).toEqual(['seller']);
  });

  it('starts unfolded on a phone when the market says so', async () => {
    mountSidebar(SidebarPhone, ['listing', 'price', 'seller'], {
      openOnPhone: true,
    });

    await expect.poll(getOpenLabels).toEqual(['price', 'seller']);
  });

  it('puts the sidebar before the main part, also for a screen reader', async () => {
    mountSidebar(SidebarDesktop, ['listing', 'price', 'seller'], {
      side: 'start',
    });

    await expect
      .poll(getTexts)
      .toEqual(['About price', 'About seller', 'About listing']);
  });

  it('replaces settings it cannot use', () => {
    expect(
      readSidebarOptions({ side: 'left', sticky: 1, width: null }),
    ).toEqual({
      gap: 'medium',
      side: 'end',
      width: 'medium',
      sticky: true,
      openOnPhone: false,
    });
  });

  it('changes one setting and keeps the others as they were', async () => {
    const { optionsChange } = mountSettings({ sticky: false });

    await userEvent.selectOptions(
      await screen.findByLabelText('Side'),
      'Before the main part',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      sticky: false,
      side: 'start',
    });
  });

  it('says that it is loading', async () => {
    TestBed.createComponent(SidebarSkeleton);

    const region = await screen.findByRole('group', { name: 'Loading' });

    expect(region.getAttribute('aria-busy')).toBe('true');
  });

  function getTexts() {
    return screen.queryAllByText(/^About/).map((text) => text.textContent);
  }

  function getOpenLabels() {
    return screen
      .getAllByText(/^(price|seller)$/)
      .filter((summary) => summary.closest('details')?.open)
      .map((summary) => summary.textContent);
  }

  function mountSidebar(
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
    TestBed.createComponent(SidebarSettings, {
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
