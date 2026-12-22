import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Progress } from './progress';

describe(Progress, () => {
  it('says how far it got', async () => {
    const { findProgress } = mountUpload(2);

    const progress = await findProgress();

    await expect.poll(() => progress.ariaValueNow).toBe('2');
    expect(progress.ariaValueMax).toBe('5');
    expect(progress.ariaValueText).toBe('2 of 5 photos');
  });

  it('fills the bar as it goes on and never overflows', async () => {
    const { findProgress, uploaded } = mountUpload(2);
    const progress = await findProgress();
    await expect.poll(() => getFilled(progress)).toBe('40%');

    uploaded.set(9);

    await expect.poll(() => getFilled(progress)).toBe('100%');
  });

  it('claims no number while nobody knows how long it takes', async () => {
    const { findProgress, uploaded } = mountUpload(2);
    const progress = await findProgress();
    await expect.poll(() => progress.ariaValueNow).toBe('2');

    uploaded.set(undefined);

    await expect.poll(() => progress.ariaValueNow).toBeNull();
  });
});

function getFilled(progress: HTMLElement) {
  return progress.querySelector<HTMLElement>('.done')?.style.inlineSize;
}

function mountUpload(initiallyUploaded: number) {
  const uploaded = signal<number | undefined>(initiallyUploaded);

  TestBed.createComponent(Progress, {
    bindings: [
      inputBinding('value', uploaded),
      inputBinding('max', () => 5),
      inputBinding('label', () => 'Uploading photos'),
      inputBinding('valueText', () => '2 of 5 photos'),
    ],
  });

  return {
    uploaded,
    findProgress: () =>
      screen.findByRole('progressbar', { name: 'Uploading photos' }),
  };
}
