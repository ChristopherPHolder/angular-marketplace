import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Divider } from './divider';

describe(Divider, () => {
  it('separates what is above from what is below', async () => {
    TestBed.createComponent(SignIn);

    const line = await screen.findByRole('separator');

    expect(line.textContent).toBe('or');
    expect(line.hasAttribute('aria-orientation')).toBe(false);
  });

  it('says when it stands between things in a row', async () => {
    TestBed.createComponent(Toolbar);

    const line = await screen.findByRole('separator');

    expect(line.getAttribute('aria-orientation')).toBe('vertical');
  });

  it('is left out for screen readers when it is decoration', async () => {
    TestBed.createComponent(Toolbar);

    expect(await screen.findAllByRole('separator')).toHaveLength(1);
  });
});

@Component({
  imports: [Divider],
  template: `<button>Sign in</button><ds-divider>or</ds-divider>`,
})
class SignIn {}

@Component({
  imports: [Divider],
  template: `
    <ds-divider [vertical]="true" />
    <ds-divider [decorative]="true" />
  `,
})
class Toolbar {}
