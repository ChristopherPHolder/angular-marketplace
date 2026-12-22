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
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { Steps } from './steps';
import { readStepsOptions } from '../steps-options';
import { StepsSettings } from '../steps-settings/steps-settings';

describe(Steps, () => {
  it('goes forward and back, and moves the focus to the step', async () => {
    mountSteps(['address', 'delivery', 'payment']);
    await expect.poll(getVisibleTexts).toEqual(['About address']);
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(getVisibleTexts).toEqual(['About delivery']);
    await expect
      .poll(() => document.activeElement?.textContent.trim())
      .toBe('delivery');
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    await expect.poll(getVisibleTexts).toEqual(['About address']);
  });

  it('only lets people jump to steps they have seen', async () => {
    mountSteps(['address', 'delivery', 'payment']);
    await expect.poll(getOpenSteps).toEqual(['address']);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(getOpenSteps).toEqual(['address', 'delivery']);
    await userEvent.click(screen.getByRole('button', { name: 'address' }));
    await expect.poll(getVisibleTexts).toEqual(['About address']);
    expect(getOpenSteps()).toEqual(['address', 'delivery']);
  });

  it('lets people start anywhere when the market allows it', async () => {
    mountSteps(['address', 'delivery', 'payment'], { order: 'free' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'payment' }),
    );

    await screen.findByRole('button', { name: 'payment', current: 'step' });
    expect(getVisibleTexts()).toEqual(['About payment']);
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
  });

  it('leaves out the steps a phone does not have', async () => {
    setUpPhone();
    mountSteps(
      ['map', 'address', 'floor plan', 'payment'],
      {},
      {
        map: 'desktop',
        'floor plan': 'desktop',
      },
    );
    await screen.findByRole('heading', { name: 'address' });
    expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await screen.findByRole('heading', { name: 'payment' });
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    expect(getOpenSteps()).toEqual(['address', 'payment']);
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ headingLevel: 3 });

    await userEvent.selectOptions(
      await screen.findByLabelText('Order'),
      'Any step at any time',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      headingLevel: 3,
      order: 'free',
    });
    expect(readStepsOptions({ order: 'any', headingLevel: 9 })).toEqual({
      order: 'fixed',
      headingLevel: 6,
    });
  });

  function getOpenSteps() {
    return within(screen.getByRole('navigation', { name: 'Steps' }))
      .getAllByRole<HTMLButtonElement>('button')
      .filter((button) => !button.disabled)
      .map((button) => button.textContent.replace(/\s+/g, ' ').trim());
  }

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

  function mountSteps(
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
    TestBed.createComponent(StepsSettings, {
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
  imports: [Steps],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-steps [items]="items()" [options]="options()" />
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
