import { screen } from '@testing-library/dom';
import {
  mountArrangement,
  readVisible,
} from '@marketplace/core/layout/testing';
import { Overlap } from './overlap';

describe(Overlap, () => {
  it('lays all other widgets over the first', async () => {
    mountArrangement(Overlap, ['picture', 'offer', 'terms']);

    await expect.poll(readVisible).toEqual(['picture', 'offer', 'terms']);
    expect(getLayer('offer')).toEqual(['the offer', 'the terms']);
    expect(getLayer('picture')).toEqual(['the picture']);
  });

  it('shows a single widget without an empty card over it', async () => {
    mountArrangement(Overlap, ['picture']);

    await expect.poll(readVisible).toEqual(['picture']);
    expect(document.querySelector('.on-top')).toBeNull();
  });

  it('overlaps as far as the market wants, sideways and upwards', async () => {
    mountArrangement(Overlap, ['picture', 'offer'], {
      options: { overlap: 'large' },
    });

    await expect.poll(getOverlap).toEqual({ columns: '4', pixels: '112px' });
  });

  function getLayer(label: string) {
    const layer = screen.getByText(`the ${label}`).closest('.below, .on-top');
    return [...(layer?.querySelectorAll('p') ?? [])].map(
      (text) => text.textContent,
    );
  }

  function getOverlap() {
    const style = screen
      .getByText('the offer')
      .closest<HTMLElement>('.layers')?.style;
    return {
      columns: style?.getPropertyValue('--columns'),
      pixels: style?.getPropertyValue('--pixels'),
    };
  }
});
