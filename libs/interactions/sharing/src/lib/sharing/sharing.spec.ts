import {
  Component,
  input,
  inputBinding,
  output,
  outputBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SharingChoice } from '../sharing';
import { Sharing } from './sharing';

const table = {
  title: 'Oak table',
  text: 'Seats six & more',
  url: 'https://shop.example/oak-table',
};

describe(Sharing, () => {
  it('opens the menu of the device', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const { shared, press } = mountButton('system-menu', {
      canShare: () => true,
      share,
    });

    await press();

    expect(share).toHaveBeenCalledWith(table);
    await expect.poll(() => shared.mock.calls).toEqual([['shared']]);
  });

  it('does nothing more when somebody closes that menu', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('', 'AbortError'));
    const { shared, press } = mountButton('system-menu', {
      canShare: () => true,
      share,
    });

    await press();

    expect(share).toHaveBeenCalledOnce();
    expect(readTargets()).toEqual([]);
    expect(shared).not.toHaveBeenCalled();
  });

  it('shows our own menu where the device has none', async () => {
    const { press } = mountButton('system-menu', { canShare: undefined });

    await press();
    await expect.poll(readTargets).toHaveLength(6);
    expect(readTargets()).toContain(
      'mailto:?body=Seats%20six%20%26%20more%20https%3A%2F%2Fshop.example%2Foak-table&subject=Oak%20table',
    );
    expect(readTargets()).toContain(
      'https://wa.me/?text=Seats+six+%26+more+https%3A%2F%2Fshop.example%2Foak-table',
    );
    expect(readTargets()).toContain(
      'https://x.com/intent/post?text=Seats+six+%26+more&url=https%3A%2F%2Fshop.example%2Foak-table',
    );

    await press();
    await expect.poll(readTargets).toEqual([]);
  });

  it('copies the link', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { shared, press } = mountButton('copy-link', {
      clipboard: { writeText },
    });

    await press();

    await expect.poll(() => shared.mock.calls).toEqual([['copied']]);
    expect(writeText).toHaveBeenCalledWith('https://shop.example/oak-table');
  });

  it('shows our own menu when copying is not allowed', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Not allowed'));
    const { press } = mountButton('copy-link', { clipboard: { writeText } });

    await press();

    await expect.poll(readTargets).toHaveLength(6);
  });

  const readTargets = () =>
    screen.queryAllByRole('link').map((link) => link.getAttribute('href'));

  /** jsdom can't share or copy, so each test says what its browser can do. */
  function mountButton(choice: SharingChoice, abilities: object) {
    const user = userEvent.setup();
    for (const [name, value] of Object.entries(abilities)) {
      const original = Object.getOwnPropertyDescriptor(navigator, name);
      Object.defineProperty(navigator, name, { value, configurable: true });
      onTestFinished(() => {
        Reflect.deleteProperty(navigator, name);
        if (original) Object.defineProperty(navigator, name, original);
      });
    }
    const shared = vi.fn<(result: string) => void>();
    TestBed.createComponent(ShareButton, {
      bindings: [
        inputBinding('choice', () => choice),
        outputBinding('shared', shared),
      ],
    });
    const press = async () =>
      user.click(await screen.findByRole('button', { name: 'Share' }));
    return { shared, press };
  }
});

@Component({
  selector: 'interaction-share-button',
  imports: [Sharing],
  template: `<button
      type="button"
      [interactionSharing]="table"
      [choice]="choice()"
      #sharing="interactionSharing"
      (shared)="shared.emit($event)"
    >
      Share
    </button>
    @if (sharing.isMenuOpen()) {
      @for (target of sharing.targets(); track target.name) {
        <a [href]="target.url">{{ target.name }}</a>
      }
    }`,
})
class ShareButton {
  readonly choice = input.required<SharingChoice>();
  readonly shared = output<string>();
  protected readonly table = table;
}
