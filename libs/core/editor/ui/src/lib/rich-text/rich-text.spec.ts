import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { RichText } from '@marketplace/core/editor/util';
import { RichTextView } from './rich-text';

describe(RichTextView, () => {
  it('draws headings, lists and marks', async () => {
    const root = mountText({
      lines: [
        { kind: 'heading', text: [{ text: 'The loft' }] },
        {
          kind: 'bullet',
          text: [{ text: 'Very ' }, { text: 'quiet', bold: true }],
        },
        { kind: 'bullet', text: [{ text: 'Bright' }] },
      ],
    });

    await screen.findByRole('heading', { name: 'The loft', level: 3 });

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(root.querySelector('li')?.textContent).toBe('Very quiet');
    expect(screen.getByText('quiet').tagName).toBe('STRONG');
  });

  it('shows what looks like code as text, and no link that could run', async () => {
    const root = mountText({
      lines: [
        {
          kind: 'paragraph',
          text: [
            { text: '<img src=x onerror=steal()>' },
            { text: ' Click', link: 'javascript:steal()' },
            { text: 'Homes', link: '/homes' },
          ],
        },
      ],
    });

    await screen.findByText('<img src=x onerror=steal()> Click');

    expect(root.querySelector('img')).toBeNull();
    expect(screen.getAllByRole('link')).toEqual([screen.getByText('Homes')]);
  });

  function mountText(value: RichText) {
    const { nativeElement } = TestBed.createComponent(RichTextView, {
      bindings: [inputBinding('value', () => value)],
    });
    return nativeElement as HTMLElement;
  }
});
