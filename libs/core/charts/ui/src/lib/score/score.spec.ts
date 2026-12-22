import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Score } from './score';

describe(Score, () => {
  it('says the score and what it means', async () => {
    mountScore();

    const ring = await screen.findByRole('progressbar', { name: 'Quality' });

    expect(ring.textContent.trim()).toBe('64');
    expect(screen.getByRole('heading').textContent).toBe('Good, with gaps');
  });

  it('shows how much each part gives', async () => {
    mountScore();

    const photos = await screen.findByRole('meter', { name: 'Photos' });

    expect(photos.getAttribute('aria-valuenow')).toBe('90');
    expect(screen.getByText('Two more sentences would help')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function mountScore() {
    TestBed.createComponent(Score, {
      bindings: [
        inputBinding('label', () => 'Quality'),
        inputBinding('score', () => 64),
        inputBinding('verdict', () => 'Good, with gaps'),
        inputBinding('parts', () => [
          { name: 'Photos', share: 90, text: 'Nine of ten' },
          { name: 'Text', share: 38, text: 'Two more sentences would help' },
        ]),
      ],
    });
  }
});
