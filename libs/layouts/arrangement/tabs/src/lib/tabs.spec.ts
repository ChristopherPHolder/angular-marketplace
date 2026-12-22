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
import { TabsDesktop } from './tabs-desktop/tabs-desktop';
import { readTabsOptions } from './tabs-options';
import { TabsPhone } from './tabs-phone/tabs-phone';
import { TabsSettings } from './tabs-settings/tabs-settings';

describe('Tabs', () => {
  it.each([TabsPhone, TabsDesktop])(
    'opens one tab at a time',
    async (layout) => {
      mountTabs(layout, ['details', 'reviews', 'delivery']);
      await expect.poll(getVisibleTexts).toEqual(['About details']);

      await userEvent.click(screen.getByRole('tab', { name: 'reviews' }));

      await expect.poll(getVisibleTexts).toEqual(['About reviews']);
      expect(screen.getByRole('tabpanel', { name: 'reviews' })).toBeTruthy();
    },
  );

  it('keeps the widgets of closed tabs in the page', async () => {
    mountTabs(TabsDesktop, ['details', 'reviews']);

    const closed = await screen.findByText('About reviews');

    expect(closed.closest('[hidden]')?.getAttribute('hidden')).toBe(
      'until-found',
    );
  });

  it('moves with the arrow keys, around the ends', async () => {
    mountTabs(TabsDesktop, ['details', 'reviews', 'delivery']);
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowLeft}');
    await expect.poll(getVisibleTexts).toEqual(['About delivery']);
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
    expect(document.activeElement?.textContent.trim()).toBe('reviews');
  });

  it('waits for Enter when the market wants that', async () => {
    mountTabs(TabsDesktop, ['details', 'reviews'], {
      activate: 'manual',
      position: 'side',
    });
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    expect(getVisibleTexts()).toEqual(['About details']);
    await userEvent.keyboard('{Enter}');

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
  });

  it('leads to the next tab from the end of a tab on a phone', async () => {
    mountTabs(TabsPhone, ['details', 'reviews']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Next: reviews' }),
    );

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
    expect(document.activeElement?.textContent.trim()).toBe('reviews');
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ look: 'filled' });

    await userEvent.selectOptions(
      await screen.findByLabelText('Place of the tabs on a desktop'),
      'Beside',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      look: 'filled',
      position: 'side',
    });
    expect(readTabsOptions({ look: 'neon', activate: 'manual' })).toEqual({
      position: 'top',
      look: 'underline',
      activate: 'manual',
      nextOnPhone: true,
    });
  });

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountTabs(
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
    TestBed.createComponent(TabsSettings, {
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
