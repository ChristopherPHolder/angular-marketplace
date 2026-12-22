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
import { ResizablePanes } from './resizable-panes';
import { readResizablePanesOptions } from '../resizable-panes-options';
import { ResizablePanesSettings } from '../resizable-panes-settings/resizable-panes-settings';

describe(ResizablePanes, () => {
  it('starts with the widths the market wants', async () => {
    mountResizablePanes(['chats', 'messages', 'offer'], { first: 30 });

    await expect.poll(getSizes).toEqual(['30', '35', '35']);
  });

  it('leaves room for the other panes', async () => {
    mountResizablePanes(['chats', 'messages'], { first: 90, smallest: 20 });

    await expect.poll(getSizes).toEqual(['80', '20']);
  });

  it('changes only the panes next to the line', async () => {
    mountResizablePanes(['chats', 'messages', 'offer'], { first: 40 });
    const line = await screen.findByRole<HTMLInputElement>('slider', {
      name: 'Width of messages',
    });

    line.value = '20';
    line.dispatchEvent(new Event('input'));

    await expect.poll(getSizes).toEqual(['40', '20', '40']);
  });

  it('puts a line between the panes that each screen has', async () => {
    mountResizablePanes(
      ['chats', 'map', 'messages'],
      { first: 50 },
      {
        map: 'desktop',
      },
    );

    await expect.poll(getLines).toEqual([
      { name: 'Width of chats', className: 'core-only-phone' },
      { name: 'Width of chats', className: 'core-only-desktop' },
      { name: 'Width of map', className: 'core-only-desktop' },
    ]);
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ smallest: 10 });

    await userEvent.click(await screen.findByLabelText(/^Same height/));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      smallest: 10,
      sameHeight: true,
    });
    expect(readResizablePanesOptions({ first: 99, smallest: 'S' })).toEqual({
      first: 90,
      smallest: 15,
      sameHeight: false,
    });
  });

  function getSizes() {
    return screen
      .getAllByRole('region')
      .map((pane) => pane.style.getPropertyValue('--size'));
  }

  function getLines() {
    return screen.getAllByRole('slider').map((line) => ({
      name: line.getAttribute('aria-label'),
      className: line.className,
    }));
  }

  function mountResizablePanes(
    labels: readonly string[],
    options: Options = {},
    only: Only = {},
  ) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
        inputBinding('only', () => only),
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

/** Which widget is for which screen only. */
type Only = Readonly<Record<string, LayoutItem['only']>>;

@Component({
  selector: 'layout-page',
  imports: [ResizablePanes],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-resizable-panes [items]="items()" [options]="options()" />
  `,
})
class Page {
  readonly labels = input.required<readonly string[]>();
  readonly options = input<Options>({});
  readonly only = input<Only>({});

  private readonly contents = viewChildren('content', { read: TemplateRef });
  protected readonly items = computed((): readonly LayoutItem[] =>
    this.contents().map((content, index) => ({
      id: `item-${index}`,
      label: this.labels()[index],
      content,
      only: this.only()[this.labels()[index]],
    })),
  );
}
