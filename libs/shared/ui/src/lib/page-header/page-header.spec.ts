import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PageHeader } from './page-header';

describe(PageHeader, () => {
  it('shows the heading', async () => {
    TestBed.createComponent(PageHeader, {
      bindings: [inputBinding('heading', () => 'Boats')],
    });

    expect(await screen.findByRole('heading', { name: 'Boats' })).toBeTruthy();
  });
});
