import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageShell } from './page-shell';

describe(PageShell, () => {
  it('puts every part in its landmark', async () => {
    TestBed.createComponent(ResultsPage);

    const filters = await screen.findByRole('complementary', {
      name: 'Filters',
    });

    expect(within(filters).getByText('Price')).toBeTruthy();
    expect(within(screen.getByRole('main')).getByText('12 bikes')).toBeTruthy();
    expect(
      within(screen.getByRole('banner')).getByRole('link', { name: 'Home' }),
    ).toBeTruthy();
  });

  it('lets the keyboard skip the header', async () => {
    TestBed.createComponent(ResultsPage);
    await screen.findByRole('button', { name: 'Skip to content' });

    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(document.activeElement).toBe(screen.getByRole('main'));
    await userEvent.tab();

    expect(document.activeElement).toBe(
      screen.getByRole('link', { name: '12 bikes' }),
    );
  });

  it('announces no part that is empty', async () => {
    TestBed.createComponent(ResultsPage);
    await screen.findByRole('main');

    expect(screen.getAllByRole('complementary')).toHaveLength(1);
    expect(screen.queryByRole('contentinfo')).toBeNull();
  });
});

@Component({
  imports: [PageShell],
  template: `
    <ds-page-shell skipLabel="Skip to content" startLabel="Filters">
      <a slot="header" href="/">Home</a>
      <p slot="start">Price</p>
      <a href="/bikes">12 bikes</a>
    </ds-page-shell>
  `,
})
class ResultsPage {}
