import { Component, input, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TabKeys } from './tab-keys';

describe(TabKeys, () => {
  it.each([
    { dir: 'ltr', next: '{ArrowRight}', previous: '{ArrowLeft}' },
    { dir: 'rtl', next: '{ArrowLeft}', previous: '{ArrowRight}' },
  ])('follows the arrows of $dir text, around the ends', async (keys) => {
    document.body.dir = keys.dir;
    onTestFinished(() => document.body.removeAttribute('dir'));
    await mountTabs();

    await userEvent.keyboard(keys.previous);
    expect(getFocused()).toBe('Reviews');

    await userEvent.keyboard(keys.next + keys.next);
    expect(getFocused()).toBe('Fit');
  });

  it('skips tabs that are disabled or not shown', async () => {
    await mountTabs();

    await userEvent.keyboard('{ArrowRight}{ArrowRight}');

    expect(getFocused()).toBe('Reviews');
  });

  it('goes up and down in a column only', async () => {
    await mountTabs({ vertical: true });
    await userEvent.keyboard('{ArrowDown}');
    expect(getFocused()).toBe('Fit');

    TestBed.resetTestingModule();
    await mountTabs();
    await userEvent.keyboard('{ArrowDown}');
    expect(getFocused()).toBe('About');
  });
});

function getFocused() {
  return document.activeElement?.textContent;
}

async function mountTabs({ vertical = false } = {}) {
  TestBed.createComponent(Tabs, {
    bindings: [inputBinding('vertical', () => vertical)],
  });
  (await screen.findByRole('tab', { name: 'About' })).focus();
}

@Component({
  imports: [TabKeys],
  template: `
    <div dsTabKeys [vertical]="vertical()">
      <button role="tab">About</button>
      <button role="tab" disabled>History</button>
      <button role="tab" style="display: none">Map</button>
      <button role="tab">Fit</button>
      <button role="tab">Reviews</button>
    </div>
  `,
})
class Tabs {
  readonly vertical = input.required<boolean>();
}
