import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { Arrangement, ArrangementName } from './arrangement';
import { Each } from '../each/each';

describe(Arrangement, () => {
  it.each([
    'grid',
    'large-tiles',
    'mosaic',
    'masonry',
    'wall',
    'rows',
  ] as const)('stays a list with a name as “%s”', async (like) => {
    mountGuides({ like });

    const list = await screen.findByRole('list', { name: 'Guides' });
    // One card comes after the other.
    await expect
      .poll(() =>
        within(list)
          .queryAllByRole('listitem')
          .map(({ textContent }) => textContent.trim()),
      )
      .toEqual(['1. Buying a bike', '2. Winter tires']);
  });

  it('goes on to the side as a carousel', async () => {
    mountGuides({ like: 'carousel' });

    expect(
      await screen.findByRole('region', { name: 'Guides' }),
    ).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('2. Winter tires')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows what is new without drawing the others again', async () => {
    const fixture = mountGuides();
    const first = await screen.findByText('1. Buying a bike');

    fixture.componentRef.setInput('guides', [
      ...GUIDES,
      { id: 'demo:3', title: 'Chains' },
    ]);

    expect(await screen.findByText('3. Chains')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('1. Buying a bike')).toBe(first);
  });

  const GUIDES = [
    { id: 'demo:1', title: 'Buying a bike' },
    { id: 'demo:2', title: 'Winter tires' },
  ];

  function mountGuides({ like = 'grid' }: { like?: ArrangementName } = {}) {
    const fixture = TestBed.createComponent(Guides);
    fixture.componentRef.setInput('guides', GUIDES);
    fixture.componentRef.setInput('like', like);
    return fixture;
  }

  @Component({
    imports: [Arrangement, Each],
    template: `<core-arrangement label="Guides" [like]="like()">
      <span *coreEach="let guide of guides(); let index = index"
        >{{ index + 1 }}. {{ guide.title }}</span
      >
    </core-arrangement>`,
  })
  class Guides {
    readonly guides = input.required<typeof GUIDES>();
    readonly like = input.required<ArrangementName>();
  }
});
