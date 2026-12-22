import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Tree } from './tree';

describe(Tree, () => {
  it('shows what is below a node once it is opened', async () => {
    const { expanded } = mountTree();
    await expect.poll(getLabels).toEqual(['Shoes', 'Bags']);

    expanded.set(['shoes']);

    await expect
      .poll(getLabels)
      .toEqual(['Shoes', 'Boots', 'Sneakers', 'Bags']);
  });

  it('opens and closes with the arrow keys', async () => {
    const { expanded } = mountTree();
    (await screen.findByRole('treeitem', { name: 'Shoes' })).focus();

    await userEvent.keyboard('{ArrowRight}');
    await expect.poll(getLabels).toContain('Boots');
    await userEvent.keyboard('{ArrowRight}{ArrowDown}');
    expect(getFocused()).toBe('Sneakers');

    await userEvent.keyboard('{ArrowLeft}');
    expect(getFocused()).toBe('Shoes');
    await userEvent.keyboard('{ArrowLeft}');
    expect(expanded()).toEqual([]);
  });

  it('picks the focused node with Enter', async () => {
    const { selected } = mountTree();
    (await screen.findByRole('treeitem', { name: 'Shoes' })).focus();

    await userEvent.keyboard('{End}{Enter}');

    expect(selected()).toBe('bags');
    await screen.findByRole('treeitem', { name: 'Bags', selected: true });
  });

  it('goes to a node by its first letter', async () => {
    mountTree();
    (await screen.findByRole('treeitem', { name: 'Shoes' })).focus();

    await userEvent.keyboard('b');

    expect(getFocused()).toBe('Bags');
  });

  it('starts at the picked node when someone tabs into it', async () => {
    const { selected } = mountTree();
    selected.set('bags');
    await screen.findByRole('treeitem', { name: 'Bags', selected: true });

    await userEvent.tab();

    expect(getFocused()).toBe('Bags');
  });
});

@Component({
  imports: [Tree],
  template: `
    <ds-tree
      label="Categories"
      [nodes]="nodes"
      [(selected)]="selected"
      [(expanded)]="expanded"
    />
  `,
})
class TreeHost {
  readonly selected = signal<string | undefined>(undefined);
  readonly expanded = signal<readonly string[]>([]);
  protected readonly nodes = [
    {
      value: 'shoes',
      label: 'Shoes',
      children: [
        { value: 'boots', label: 'Boots' },
        { value: 'sneakers', label: 'Sneakers' },
      ],
    },
    { value: 'bags', label: 'Bags' },
  ];
}

function mountTree() {
  return TestBed.createComponent(TreeHost).componentInstance;
}

function getLabels() {
  return screen
    .getAllByRole('treeitem')
    .map((item) => item.textContent?.trim());
}

function getFocused() {
  return document.activeElement?.textContent?.trim();
}
