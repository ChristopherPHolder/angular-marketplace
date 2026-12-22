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
import { Tabs } from './tabs';
import { readTabsOptions } from '../tabs-options';
import { TabsSettings } from '../tabs-settings/tabs-settings';

describe(Tabs, () => {
  it('opens one tab at a time and keeps the others in the page', async () => {
    mountTabs(['details', 'reviews', 'delivery']);
    await expect.poll(getVisibleTexts).toEqual(['About details']);

    await userEvent.click(screen.getByRole('tab', { name: 'reviews' }));

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
    expect(screen.getByRole('tabpanel', { name: 'reviews' })).toBeTruthy();
    const closed = screen.getByText('About details').closest('[hidden]');
    expect(closed?.getAttribute('hidden')).toBe('until-found');
  });

  it.each([
    { dir: 'ltr', next: '{ArrowRight}', previous: '{ArrowLeft}' },
    { dir: 'rtl', next: '{ArrowLeft}', previous: '{ArrowRight}' },
  ])('follows the arrow keys around the ends in $dir', async (keys) => {
    document.body.dir = keys.dir;
    onTestFinished(() => document.body.removeAttribute('dir'));
    mountTabs(['details', 'reviews', 'delivery']);
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard(keys.previous);
    await expect.poll(getVisibleTexts).toEqual(['About delivery']);
    await userEvent.keyboard(keys.next + keys.next);

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
  });

  it('waits for Enter when the market wants that', async () => {
    mountTabs(['details', 'reviews'], { activate: 'manual', position: 'side' });
    await screen.findAllByRole('tab');

    await userEvent.tab();
    await userEvent.keyboard('{ArrowDown}');
    expect(getVisibleTexts()).toEqual(['About details']);
    await userEvent.keyboard('{Enter}');

    await expect.poll(getVisibleTexts).toEqual(['About reviews']);
  });

  it('starts with the first tab a phone has, and skips what it has not', async () => {
    setUpPhone();
    mountTabs(['map', 'details', 'reviews'], {}, { map: 'desktop' });

    await screen.findByRole('tab', { name: 'details', selected: true });
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getByRole('tabpanel', { name: 'details' })).toBeTruthy();
    await userEvent.tab();
    await userEvent.keyboard('{ArrowLeft}');

    await screen.findByRole('tab', { name: 'reviews', selected: true });
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ look: 'filled' });

    await userEvent.selectOptions(
      await screen.findByLabelText('Place of the tabs'),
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
    });
  });

  /** jsdom knows no media queries, so this does what the page layout does on a phone. */
  function setUpPhone() {
    const style = document.createElement('style');
    style.textContent = ':root body .core-only-desktop { display: none }';
    document.head.append(style);
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    onTestFinished(() => {
      style.remove();
      vi.unstubAllGlobals();
    });
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountTabs(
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
    TestBed.createComponent(TabsSettings, {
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
  imports: [Tabs],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-tabs [items]="items()" [options]="options()" />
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
