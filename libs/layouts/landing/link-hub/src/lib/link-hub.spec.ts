import { NgComponentOutlet } from '@angular/common';
import {
  Component,
  Type,
  input,
  inputBinding,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Options } from '@marketplace/core/configuration/util';
import { LinkHubDesktop } from './link-hub-desktop/link-hub-desktop';
import { readLinkHubOptions } from './link-hub-options';
import { LinkHubPhone } from './link-hub-phone/link-hub-phone';
import { LinkHubSettings } from './link-hub-settings/link-hub-settings';
import { LinkHubSkeleton } from './link-hub-skeleton/link-hub-skeleton';

describe.each([
  ['phone', LinkHubPhone],
  ['desktop', LinkHubDesktop],
])('link-hub on a %s', (_, layout) => {
  it('places every slot once', async () => {
    const { getSlots } = mountLayout(layout);

    await expect
      .poll(() => getSlots())
      .toEqual(['the extra', 'the footer', 'the hero', 'the main']);
  });

  it('leaves nothing behind for slots nobody filled', async () => {
    mountLayout(layout, {}, false);

    await expect.poll(() => document.body.textContent?.trim()).toBe('the main');
  });
});

describe('link-hub options', () => {
  it('puts the extra part above the links', async () => {
    const { getSlots } = mountLayout(LinkHubPhone, { extraFirst: true });

    await expect.poll(() => getSlots().length).toBe(4);
    const [extra, links] = [
      screen.getByText('the extra'),
      screen.getByText('the main'),
    ];
    expect(extra.compareDocumentPosition(links)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('falls back when the configuration makes no sense', () => {
    expect(
      readLinkHubOptions({ extraFirst: 'nonsense', backdrop: 'nonsense' }),
    ).toEqual({ extraFirst: false, backdrop: 'glow' });
  });
});

describe(LinkHubSettings, () => {
  it('reports a change and keeps what it does not know', async () => {
    const optionsChange = vi.fn<(options: Options) => void>();
    TestBed.createComponent(LinkHubSettings, {
      bindings: [
        inputBinding('options', () => ({ from: 'elsewhere' })),
        outputBinding('optionsChange', optionsChange),
      ],
    });

    await userEvent.click(
      await screen.findByLabelText('Put the extra part above the links'),
    );

    expect(optionsChange).toHaveBeenCalledExactlyOnceWith({
      from: 'elsewhere',
      extraFirst: true,
    });
  });
});

describe(LinkHubSkeleton, () => {
  it('says that the page is loading', async () => {
    TestBed.createComponent(LinkHubSkeleton, {
      bindings: [inputBinding('screen', () => 'phone')],
    });

    const region = await screen.findByRole('region', { busy: true });
    expect(region.ariaLabel).toBe('Loading the page');
  });
});

@Component({
  imports: [NgComponentOutlet],
  template: `
    <ng-template #hero><p>the hero</p></ng-template>
    <ng-template #main><p>the main</p></ng-template>
    <ng-template #extra><p>the extra</p></ng-template>
    <ng-template #footer><p>the footer</p></ng-template>
    <ng-container
      *ngComponentOutlet="
        layout();
        inputs: {
          options: options(),
          slots: full() ? { hero, main, extra, footer } : { main },
        }
      "
    />
  `,
})
class Page {
  readonly layout = input.required<Type<unknown>>();
  readonly options = input.required<Options>();
  readonly full = input.required<boolean>();
}

function mountLayout(
  layout: Type<unknown>,
  options: Options = {},
  full = true,
) {
  TestBed.createComponent(Page, {
    bindings: [
      inputBinding('layout', () => layout),
      inputBinding('options', () => options),
      inputBinding('full', () => full),
    ],
  });

  return {
    getSlots: () =>
      screen
        .queryAllByText(/^the /)
        .map((slot) => slot.textContent)
        .sort(),
  };
}
