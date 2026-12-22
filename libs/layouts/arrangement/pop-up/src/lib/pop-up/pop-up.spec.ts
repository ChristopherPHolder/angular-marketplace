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
import { PopUp } from './pop-up';
import { readPopUpOptions } from '../pop-up-options';
import { PopUpSettings } from '../pop-up-settings/pop-up-settings';

describe(PopUp, () => {
  it('opens with its widgets, and closes on Escape or with its button', async () => {
    mountPopUp(['newsletter'], { label: 'Stay in touch' });
    const trigger = await screen.findByRole('button', {
      name: 'Stay in touch',
    });
    expect(screen.queryByRole('dialog')).toBeNull();

    await userEvent.click(trigger);
    const dialog = await screen.findByRole('dialog', { name: 'Stay in touch' });
    expect(dialog.contains(screen.getByText('About newsletter'))).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    await userEvent.click(trigger);
    await userEvent.click(await screen.findByRole('button', { name: 'Close' }));

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('opens by itself after a while, and only once', async () => {
    const { wait } = setUpClock();
    mountPopUp(['newsletter'], { opens: 'by-itself', delay: 5 });
    await wait(4900);
    expect(screen.queryByRole('dialog')).toBeNull();

    await wait(200);
    screen.getByRole<HTMLButtonElement>('button', { name: 'Close' }).click();
    await wait(60_000);

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('never opens by itself over another dialog', async () => {
    const { wait } = setUpClock();
    const other = document.createElement('dialog');
    other.setAttribute('open', '');
    document.body.append(other);
    onTestFinished(() => other.remove());
    mountPopUp(['newsletter'], { opens: 'by-itself', delay: 1 });

    await wait(3000);

    expect(screen.getAllByRole('dialog')).toEqual([other]);
    expect(screen.getByRole('button', { name: 'newsletter' })).toBeTruthy();
  });

  it('changes one setting, and replaces what it cannot use', async () => {
    const { optionsChange } = mountSettings({ delay: 8 });

    await userEvent.selectOptions(
      await screen.findByLabelText('How it opens'),
      'By itself',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      delay: 8,
      opens: 'by-itself',
    });
    expect(readPopUpOptions({ opens: 'on-leave', delay: 900 })).toEqual({
      label: '',
      opens: 'by-button',
      delay: 60,
      size: 'medium',
    });
  });

  function setUpClock() {
    vi.useFakeTimers();
    onTestFinished(() => void vi.useRealTimers());
    return {
      wait: (milliseconds: number) => vi.advanceTimersByTimeAsync(milliseconds),
    };
  }

  function mountPopUp(labels: readonly string[], options: Options = {}) {
    TestBed.createComponent(Page, {
      bindings: [
        inputBinding('labels', () => labels),
        inputBinding('options', () => options),
      ],
    });
  }

  function mountSettings(options: Options) {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(PopUpSettings, {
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
  imports: [PopUp],
  template: `
    @for (label of labels(); track label) {
      <ng-template #content
        ><p>About {{ label }}</p></ng-template
      >
    }
    <layout-pop-up [items]="items()" [options]="options()" />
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
