import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Icon } from './icon';
import { IconName, isIconName } from './icon-paths';

describe(Icon, () => {
  it('says its label', async () => {
    mountIcon({ label: 'Favorite' });

    expect(await screen.findByRole('img', { name: 'Favorite' })).toBeTruthy();
  });

  it('is skipped by screen readers when it is decoration', async () => {
    const { getDrawing } = mountIcon({});

    await expect.poll(getDrawing).toBeTruthy();
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('draws another icon when the name changes', async () => {
    const { name, getDrawing } = mountIcon({});
    await expect.poll(getDrawing).toBeTruthy();
    const before = getDrawing();

    name.set('truck');

    await expect.poll(getDrawing).not.toBe(before);
  });

  it('tells names from data apart from anything else', () => {
    expect(isIconName('truck')).toBe(true);
    expect(isIconName('toString')).toBe(false);
  });
});

function mountIcon({ label }: { label?: string }) {
  const name = signal<IconName>('heart');
  const { nativeElement } = TestBed.createComponent(Icon, {
    bindings: [inputBinding('name', name), inputBinding('label', () => label)],
  });

  return {
    name,
    getDrawing: () =>
      (nativeElement as HTMLElement).querySelector('path')?.getAttribute('d'),
  };
}
