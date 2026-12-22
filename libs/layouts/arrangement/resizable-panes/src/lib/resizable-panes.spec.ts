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
import { ResizablePanesDesktop } from './resizable-panes-desktop/resizable-panes-desktop';
import { readResizablePanesOptions } from './resizable-panes-options';
import { ResizablePanesPhone } from './resizable-panes-phone/resizable-panes-phone';
import { ResizablePanesSettings } from './resizable-panes-settings/resizable-panes-settings';
import { moveLine, startSizes } from './pane-sizes';

describe('Resizable panes', () => {
  it('shows one pane at a time on a phone', async () => {
    mountResizablePanes(ResizablePanesPhone, ['chats', 'messages']);
    await expect.poll(getVisibleTexts).toEqual(['About chats']);

    await userEvent.click(screen.getByRole('button', { name: 'messages' }));

    await expect.poll(getVisibleTexts).toEqual(['About messages']);
    expect(
      screen.getByRole('button', { name: 'messages', pressed: true }),
    ).toBeTruthy();
  });

  it('moves a line with the keyboard, and back to where it started', async () => {
    mountResizablePanes(ResizablePanesDesktop, ['chats', 'messages'], {
      sizes: [30, 70],
      smallest: 20,
    });
    await expect.poll(getWidth).toBe('30');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect.poll(getWidth).toBe('40');
    await userEvent.keyboard('{Home}');
    await expect.poll(getWidth).toBe('20');
    await userEvent.keyboard('{End}');
    await expect.poll(getWidth).toBe('80');
    await userEvent.keyboard('{Enter}');

    await expect.poll(getWidth).toBe('30');
  });

  it('moves a line with buttons, for people who cannot drag', async () => {
    mountResizablePanes(ResizablePanesDesktop, ['chats', 'messages']);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make chats narrower' }),
    );

    await expect.poll(getWidth).toBe('45');
  });

  it.each([
    { wanted: [], sizes: [25, 25, 25, 25] },
    { wanted: [40], sizes: [40, 20, 20, 20] },
    { wanted: [70, 10, 10, 10], sizes: [70, 10, 10, 10] },
    { wanted: [100, 100, 100, 100], sizes: [25, 25, 25, 25] },
  ])('makes panes of $wanted fit', ({ wanted, sizes }) => {
    expect(startSizes(4, wanted, 10)).toEqual(sizes);
  });

  it('leaves the panes that are not beside the line alone', () => {
    expect(moveLine([30, 30, 40], 0, 50, 10)).toEqual([50, 10, 40]);
  });

  it('reads the widths someone writes down', async () => {
    const { optionsChange } = mountSettings({ smallest: 10 });
    const widths = await screen.findByLabelText(/^Widths to start with/);

    await userEvent.type(widths, '25, 75, wide');
    await userEvent.tab();

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      smallest: 10,
      sizes: [25, 75],
    });
    expect(readResizablePanesOptions({ sizes: 30, smallest: 80 })).toEqual({
      sizes: [],
      smallest: 30,
      height: 'content',
    });
  });

  function getWidth() {
    return screen.getByRole('separator').getAttribute('aria-valuenow');
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountResizablePanes(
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
    TestBed.createComponent(ResizablePanesSettings, {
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
