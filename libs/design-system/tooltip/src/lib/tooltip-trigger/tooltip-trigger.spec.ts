import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TooltipTrigger } from './tooltip-trigger';

describe(TooltipTrigger, () => {
  it('describes the button that is reached with the keyboard', async () => {
    mountTooltip();

    await userEvent.tab();

    const tooltip = await screen.findByRole('tooltip');
    expect(tooltip.textContent).toBe('Only you can see this');
    expect(getButton().getAttribute('aria-describedby')).toBe(
      `note ${tooltip.id}`,
    );
  });

  it('closes with Escape and leaves the focus where it is', async () => {
    mountTooltip();
    await userEvent.tab();
    await screen.findByRole('tooltip');

    await userEvent.keyboard('{Escape}');

    expect(screen.queryByRole('tooltip')).toBeNull();
    expect(document.activeElement).toBe(getButton());
    expect(getButton().getAttribute('aria-describedby')).toBe('note');
  });

  it('waits before it shows to someone passing by', async () => {
    const user = useFakeTimers();
    mountTooltip();

    await user.hover(getButton());
    await vi.advanceTimersByTimeAsync(300);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await vi.advanceTimersByTimeAsync(200);
    expect(screen.queryByRole('tooltip')).not.toBeNull();
  });

  it('stays while the pointer is on it', async () => {
    const user = useFakeTimers();
    mountTooltip();
    await user.hover(getButton());
    await vi.advanceTimersByTimeAsync(500);

    await user.hover(screen.getByRole('tooltip'));
    await vi.advanceTimersByTimeAsync(1000);
    expect(screen.queryByRole('tooltip')).not.toBeNull();

    await user.unhover(screen.getByRole('tooltip'));
    await vi.advanceTimersByTimeAsync(200);
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});

@Component({
  imports: [TooltipTrigger],
  template: `
    <button dsTooltip="Only you can see this" aria-describedby="note">
      Note
    </button>
  `,
})
class TooltipHost {}

function mountTooltip() {
  TestBed.createComponent(TooltipHost);
}

function getButton() {
  return screen.getByRole('button', { name: 'Note' });
}

function useFakeTimers() {
  vi.useFakeTimers();
  onTestFinished(() => {
    vi.useRealTimers();
  });
  return userEvent.setup({ advanceTimers: vi.advanceTimersByTimeAsync });
}
