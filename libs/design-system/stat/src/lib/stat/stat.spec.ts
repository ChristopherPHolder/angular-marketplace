import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Stat, Trend } from './stat';

describe(Stat, () => {
  it('shows a number under its name', async () => {
    mountStat('Visitors', 'flat');

    const name = await screen.findByText('Visitors');
    expect(name.nextElementSibling?.textContent).toBe('1,204');
  });

  it('shows growth as good news', async () => {
    mountStat('Visitors', 'up');

    expect((await screen.findByText('12%')).className).toBe('good');
  });

  it('shows growth as bad news when less is better', async () => {
    mountStat('Returns', 'up', 'down');

    expect((await screen.findByText('12%')).className).toBe('bad');
  });

  it('shows no change as neither', async () => {
    mountStat('Visitors', 'flat');

    expect((await screen.findByText('12%')).className).toBe('neutral');
  });
});

function mountStat(label: string, trend: Trend, goodWhen: Trend = 'up') {
  TestBed.createComponent(Stat, {
    bindings: [
      inputBinding('label', () => label),
      inputBinding('value', () => '1,204'),
      inputBinding('change', () => '12%'),
      inputBinding('trend', () => trend),
      inputBinding('goodWhen', () => goodWhen),
    ],
  });
}
