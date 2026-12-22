import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Meter } from './meter';

describe(Meter, () => {
  it('tells screen readers the value in words', async () => {
    mountStock();

    const meter = await screen.findByRole('meter', { name: 'In stock' });

    expect(meter.getAttribute('aria-valuetext')).toBe('3 of 10 left');
    expect(meter.getAttribute('aria-valuenow')).toBe('3');
    expect(meter.getAttribute('aria-valuemax')).toBe('10');
  });

  it('never goes past its limits', async () => {
    const { value } = mountStock();
    const meter = await screen.findByRole('meter');

    value.set(14);

    await expect.poll(() => meter.getAttribute('aria-valuenow')).toBe('10');
  });
});

function mountStock() {
  const value = signal(3);
  TestBed.createComponent(Meter, {
    bindings: [
      inputBinding('value', value),
      inputBinding('max', () => 10),
      inputBinding('label', () => 'In stock'),
      inputBinding('valueText', () => '3 of 10 left'),
    ],
  });
  return { value };
}
