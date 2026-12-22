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
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { StepsDesktop } from './steps-desktop/steps-desktop';
import { readStepsOptions } from './steps-options';
import { StepsPhone } from './steps-phone/steps-phone';
import { StepsSettings } from './steps-settings/steps-settings';

describe('Steps', () => {
  it.each([StepsPhone, StepsDesktop])(
    'goes forward and back, and moves the focus to the step',
    async (layout) => {
      mountSteps(layout, ['address', 'delivery', 'payment']);
      await expect.poll(getVisibleTexts).toEqual(['About address']);
      expect(screen.queryByRole('button', { name: 'Back' })).toBeNull();

      await userEvent.click(screen.getByRole('button', { name: 'Next' }));

      await expect.poll(getVisibleTexts).toEqual(['About delivery']);
      await expect
        .poll(() => document.activeElement?.textContent.trim())
        .toBe('delivery');
      await userEvent.click(screen.getByRole('button', { name: 'Back' }));
      await expect.poll(getVisibleTexts).toEqual(['About address']);
    },
  );

  it('has no next step after the last', async () => {
    mountSteps(StepsPhone, ['address', 'payment']);

    await userEvent.click(await screen.findByRole('button', { name: 'Next' }));

    await expect.poll(getVisibleTexts).toEqual(['About payment']);
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    expect(screen.getByRole('progressbar').getAttribute('aria-valuenow')).toBe(
      '2',
    );
  });

  it('only lets people jump to steps they have seen', async () => {
    mountSteps(StepsDesktop, ['address', 'delivery', 'payment']);
    await screen.findByRole('button', { name: 'address' });
    expect(getOpenSteps()).toEqual(['address']);

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    await expect.poll(getOpenSteps).toEqual(['address Done', 'delivery']);
    await userEvent.click(screen.getByRole('button', { name: 'address Done' }));
    await expect.poll(getVisibleTexts).toEqual(['About address']);
    expect(getOpenSteps()).toEqual(['address', 'delivery']);
  });

  it('lets people start anywhere when the market allows it', async () => {
    mountSteps(StepsDesktop, ['address', 'delivery', 'payment'], {
      order: 'free',
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'payment' }),
    );

    await expect.poll(getVisibleTexts).toEqual(['About payment']);
    expect(
      screen.getByRole('button', { name: 'payment', current: 'step' }),
    ).toBeTruthy();
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ order: 'free' });

    await userEvent.click(await screen.findByLabelText('Number the steps'));

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      order: 'free',
      numbered: false,
    });
    expect(readStepsOptions({ order: 'any', headingLevel: 9 })).toEqual({
      order: 'fixed',
      position: 'top',
      numbered: true,
      headingLevel: 6,
    });
  });

  function getOpenSteps() {
    return within(screen.getByRole('navigation', { name: 'Steps' }))
      .getAllByRole<HTMLButtonElement>('button')
      .filter((button) => !button.disabled)
      .map((button) => button.textContent.replace(/\s+/g, ' ').trim());
  }

  function getVisibleTexts() {
    return screen
      .queryAllByText(/^About/)
      .filter((text) => !text.closest('[hidden]'))
      .map((text) => text.textContent);
  }

  function mountSteps(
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
    TestBed.createComponent(StepsSettings, {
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
