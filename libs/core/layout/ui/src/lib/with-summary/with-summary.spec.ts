import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { WithSummary } from './with-summary';

describe(WithSummary, () => {
  it('reads the summary right after the questions, wherever it stands', async () => {
    TestBed.createComponent(CalculatorHost);

    await screen.findByText('€380 a month');

    expect(
      screen.getAllByRole('paragraph').map(({ textContent }) => textContent),
    ).toEqual(['How much?', '€380 a month', 'Who lends it?']);
  });
});

@Component({
  imports: [WithSummary],
  template: `<core-with-summary>
    <p slot="more">Who lends it?</p>
    <p slot="summary">€380 a month</p>
    <p>How much?</p>
  </core-with-summary>`,
})
class CalculatorHost {}
