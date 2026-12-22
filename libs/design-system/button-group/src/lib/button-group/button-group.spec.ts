import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ButtonGroup } from './button-group';

describe(ButtonGroup, () => {
  it('names the group', async () => {
    await mountButtonGroup();

    expect(await screen.findByRole('group', { name: 'Zoom' })).toBeDefined();
  });

  it('moves with the arrow keys and skips disabled buttons', async () => {
    const { focus, getFocused } = await mountButtonGroup();
    focus('In');

    await userEvent.keyboard('{ArrowRight}');

    expect(getFocused()).toBe('Reset');
  });

  it('starts over after the last button', async () => {
    const { focus, getFocused } = await mountButtonGroup();
    focus('Reset');

    await userEvent.keyboard('{ArrowRight}');

    expect(getFocused()).toBe('In');
  });
});

async function mountButtonGroup() {
  @Component({
    imports: [ButtonGroup],
    template: `<ds-button-group label="Zoom">
      <button>In</button>
      <button disabled>Out</button>
      <button>Reset</button>
    </ds-button-group>`,
  })
  class Host {}

  TestBed.createComponent(Host);
  await screen.findByText('Reset');

  return {
    focus: (name: string) => screen.getByRole('button', { name }).focus(),
    getFocused: () => document.activeElement?.textContent,
  };
}
