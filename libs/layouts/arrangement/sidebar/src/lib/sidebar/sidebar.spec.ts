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
import { Sidebar } from './sidebar';
import { readSidebarOptions } from '../sidebar-options';
import { SidebarSettings } from '../sidebar-settings/sidebar-settings';

describe(Sidebar, () => {
  it('folds each widget of the sidebar under its name', async () => {
    mountSidebar(['listing', 'price', 'seller']);
    await expect.poll(getOpenLabels).toEqual([]);

    await userEvent.click(screen.getByText('seller'));

    await expect.poll(getOpenLabels).toEqual(['seller']);
  });

  it('starts unfolded when the market says so', async () => {
    mountSidebar(['listing', 'price', 'seller'], { openOnPhone: true });

    await expect.poll(getOpenLabels).toEqual(['price', 'seller']);
  });

  it('has the main part first in the page, whatever its side', async () => {
    mountSidebar(['listing', 'price', 'seller'], { side: 'start' });

    await expect
      .poll(getVisibleTexts)
      .toEqual(['About listing', 'About price', 'About seller']);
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

  function getOpenLabels() {
    return screen
      .getAllByText(/^(price|seller)$/)
      .filter((summary) => summary.closest('details')?.open)
      .map((summary) => summary.textContent);
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountSidebar(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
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
  imports: [Sidebar],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-sidebar [items]="items()" [options]="options()" />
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
