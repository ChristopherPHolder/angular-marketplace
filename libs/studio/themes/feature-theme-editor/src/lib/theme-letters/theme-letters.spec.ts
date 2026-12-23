import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { ThemeChange } from '../theme-change';
import { ThemeLetters } from './theme-letters';

describe(ThemeLetters, () => {
  it('shows how big everything gets', () => {
    mountLetters({ 'text-size': '110%' });

    expect(screen.getByText('35.2 px')).toBeTruthy();
    expect(screen.getByText('17.6 px')).toBeTruthy();
  });

  it('gives the usual size back to the app', () => {
    const { changes } = mountLetters({ 'text-size': '110%' });
    const size = screen.getByRole('slider', { name: /Size of all texts/ });

    fireEvent.input(size, { target: { value: '120' } });
    fireEvent.input(size, { target: { value: '100' } });

    expect(changes).toEqual([
      { name: 'text-size', value: '120%' },
      { name: 'text-size', value: '' },
    ]);
  });

  it('keeps letters nobody offers', () => {
    mountLetters({ 'font-body': '"Comic Sans MS", cursive' });

    expect(screen.getAllByRole('option', { name: 'As it is' })).toHaveLength(1);
  });

  function mountLetters(theme: object) {
    const changes: ThemeChange[] = [];
    TestBed.createComponent(ThemeLetters, {
      bindings: [
        inputBinding('theme', () => theme),
        outputBinding<ThemeChange>('changed', (one) => changes.push(one)),
      ],
    });
    TestBed.tick();
    return { changes };
  }
});
