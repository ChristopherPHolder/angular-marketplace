import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { DistractionFreeSettings } from './distraction-free-settings/distraction-free-settings';
import { DistractionFreeSkeleton } from './distraction-free-skeleton/distraction-free-skeleton';
import { DistractionFree } from './distraction-free/distraction-free';

describe(DistractionFree, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('puts the menu at the end of the page instead of behind a button', async () => {
    mountPage({ menu: 'footer' });

    const footer = await screen.findByRole('contentinfo');
    expect(within(footer).getByText('the navigation')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
  });
});

describe(DistractionFreeSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DistractionFreeSettings, {
      bindings: [
        inputBinding('options', () => ({
          width: 'nonsense',
          menu: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByLabelText('Page width'),
      'medium',
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      width: 'medium',
      menu: 'corner',
    });
  });
});

describe(DistractionFreeSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DistractionFreeSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [DistractionFree],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-distraction-free
      [options]="options()"
      [slots]="
        full()
          ? {
              header: { content: header },
              navigation: { content: navigation },
              main: { content: main },
              aside: { content: aside },
              footer: { content: footer },
            }
          : { main: { content: main } }
      "
    />
  `,
})
class Page {
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountPage(options: Options = {}, { full = true } = {}) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    /** In the order of the page, which screen readers follow too. */
    readSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent?.slice(4))
        .join(' '),
  };
}
