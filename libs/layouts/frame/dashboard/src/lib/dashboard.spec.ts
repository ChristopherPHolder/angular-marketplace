import { Component, input, inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { DashboardSettings } from './dashboard-settings/dashboard-settings';
import { DashboardSkeleton } from './dashboard-skeleton/dashboard-skeleton';
import { Dashboard } from './dashboard/dashboard';

describe(Dashboard, () => {
  it('places every slot once', async () => {
    const { readSlots } = mountPage();

    await expect.poll(readSlots).toBe('header navigation main aside footer');
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountPage({}, { full: false });

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });

  it('folds the panel', async () => {
    mountPage();
    const panel = await screen.findByRole<HTMLDetailsElement>('group');
    await expect.poll(() => panel.open).toBe(true);

    await userEvent.click(screen.getByText('Overview'));

    expect(panel.open).toBe(false);
  });
});

describe(DashboardSettings, () => {
  it('reports a change, with defaults for what makes no sense', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(DashboardSettings, {
      bindings: [
        inputBinding('options', () => ({
          density: 'nonsense',
          asideOpen: 'nonsense',
        })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Start with the panel open' }),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      density: 'comfortable',
      asideOpen: false,
    });
  });
});

describe(DashboardSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(DashboardSkeleton);

    const status = await screen.findByRole('status');
    await expect.poll(() => status.textContent).toContain('Loading the page');
  });
});

@Component({
  imports: [Dashboard],
  template: `
    <ng-template #header><p>the header</p></ng-template>
    <ng-template #navigation><p>the navigation</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #aside><p>the aside</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <layout-frame-dashboard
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
