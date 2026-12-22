import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { CardLink } from '../card-link/card-link';
import { Card } from './card';

describe(Card, () => {
  it('puts everything in reading order, whatever order it was given in', async () => {
    const { getTexts } = mountCard();

    await expect
      .poll(getTexts)
      .toEqual(['Picture', 'Canvas tent', 'Sleeps four', 'Save']);
  });

  it('is announced once, by the text of its link', async () => {
    mountCard();

    const links = await screen.findAllByRole('link');

    expect(links.map((link) => link.textContent)).toEqual(['Canvas tent']);
  });

  it('marks the chosen card', async () => {
    const { selected, getCard } = mountCard();
    await expect.poll(() => getCard().classList).not.toContain('selected');

    selected.set(true);

    await expect.poll(() => getCard().classList).toContain('selected');
  });
});

function mountCard() {
  const selected = signal(false);

  @Component({
    imports: [Card, CardLink],
    template: `<ds-card data-testid="card" [selected]="selected()">
      <button slot="footer">Save</button>
      <p>Sleeps four</p>
      <a slot="header" dsCardLink href="/tent">Canvas tent</a>
      <div slot="media">Picture</div>
    </ds-card>`,
  })
  class Host {
    protected readonly selected = selected;
  }

  TestBed.createComponent(Host);
  const getCard = () => screen.getByTestId('card');

  return {
    selected,
    getCard,
    getTexts: () =>
      [...getCard().querySelectorAll('a, p, [slot=media], button')].map(
        (element) => element.textContent,
      ),
  };
}
