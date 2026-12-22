import { Component, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { ContentBlock, fromPlainText } from '@marketplace/core/editor/util';
import {
  WidgetRegistryFake,
  provideWidgetRegistryFake,
} from '@marketplace/core/widgets/testing';
import { ContentBlocks } from './content-blocks';

@Component({ selector: 'core-lamps', template: 'Lamps to buy' })
class Lamps {}

const PICTURE = { src: '/lamp.svg', alt: 'A lamp', width: 4, height: 3 };

describe(ContentBlocks, () => {
  it('shows every kind in the order it was written', () => {
    const page = show([
      { id: 'b1', kind: 'heading', title: 'Before winter', level: 2 },
      { id: 'b2', kind: 'text', text: fromPlainText('Oil the chain') },
      { id: 'b3', kind: 'quote', quote: 'It runs', by: 'Milo' },
      {
        id: 'b4',
        kind: 'questions',
        items: [{ title: 'How often?', text: 'Once a month' }],
      },
    ]);

    screen.getByRole('heading', { level: 2, name: 'Before winter' });
    expect(page.textContent).toMatch(
      /Before winter.*Oil the chain.*It runs.*Milo.*How often\?.*Once a month/s,
    );
  });

  it('names the columns of a table', () => {
    show([
      {
        id: 'b1',
        kind: 'table',
        caption: 'Sizes',
        rows: [
          ['Size', 'Length'],
          ['S', '40 cm'],
        ],
      },
    ]);

    screen.getByRole('table', { name: 'Sizes' });
    screen.getByRole('columnheader', { name: 'Length' });
    screen.getByRole('cell', { name: '40 cm' });
  });

  it('leaves out what nobody has filled in', () => {
    const page = show([
      { id: 'b1', kind: 'picture', caption: 'Soon', width: 'text' },
      { id: 'b2', kind: 'button', label: 'Go', link: '' },
      { id: 'b3', kind: 'gallery', pictures: [], columns: 3 },
    ]);

    expect(page.textContent?.trim()).toBe('');
  });

  it('opens a picture of a gallery large', async () => {
    show([{ id: 'b1', kind: 'gallery', pictures: [PICTURE], columns: 3 }]);

    screen.getByRole('button', { name: 'Show A lamp large' });
  });

  it('loads a widget the text names', async () => {
    show([
      {
        id: 'b1',
        kind: 'widget',
        placement: { widget: 'blocks/listings/lamps' },
      },
    ]);

    expect(await screen.findByText('Lamps to buy')).toBeInstanceOf(HTMLElement);
  });

  function show(blocks: readonly ContentBlock[]): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideTrackerFake(),
        provideWidgetRegistryFake(),
      ],
    });
    TestBed.inject(WidgetRegistryFake).setWidgets({
      'blocks/listings/lamps': Lamps,
    });
    const fixture = TestBed.createComponent(ContentBlocks, {
      bindings: [inputBinding('blocks', () => blocks)],
    });
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }
});
