import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ContrastProblem,
  findContrastProblems,
} from '@marketplace/core/theming/util';
import { ContrastList } from './contrast-list';

describe(ContrastList, () => {
  it('names the colors the way the editor does', () => {
    mountList(findContrastProblems({ 'color-text': '#bbbbbb' }));

    const lines = screen.getAllByRole('listitem').map((one) => one.textContent);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain('Text on Background');
    expect(lines[0]).toContain('it takes 4.5');
  });

  it('says so when everybody can read it', () => {
    mountList([]);

    expect(screen.getByText('Everybody can read this')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('listitem')).toBeNull();
  });

  function mountList(problems: readonly ContrastProblem[]) {
    TestBed.createComponent(ContrastList, {
      bindings: [inputBinding('problems', () => problems)],
    });
    TestBed.tick();
  }
});
