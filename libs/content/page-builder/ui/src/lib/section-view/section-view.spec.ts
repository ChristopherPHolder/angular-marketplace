import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  ContentBlock,
  PageSection,
  emptyBlock,
} from '@marketplace/core/editor/util';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { SectionView } from './section-view';

const HEADING: ContentBlock = {
  ...emptyBlock('heading', 'b2'),
  title: 'Delivery',
};
const QUOTE: ContentBlock = { ...emptyBlock('quote', 'b3'), quote: 'So fast!' };

describe(SectionView, () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ providers: [provideNoLayouts()] }),
  );

  it('shows what is in it, whichever way it is arranged', async () => {
    mount('columns');

    expect(
      await screen.findByRole('heading', { name: 'Delivery' }),
    ).toBeTruthy();
    expect(screen.getByText('So fast!')).toBeTruthy();
  });

  it('leaves the heading to the tab', async () => {
    mount('tabs', [HEADING, QUOTE, emptyBlock('divider', 'b4')]);

    expect(await screen.findByText('So fast!')).toBeTruthy();
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('says what is still missing, but only to whoever builds it', async () => {
    const blocks = [HEADING, emptyBlock('picture', 'b5')];
    const page = mount('stack', blocks);
    await screen.findByRole('heading', { name: 'Delivery' });
    expect(screen.queryByText('Picture')).toBeNull();

    page.destroy();
    mount('stack', blocks, true);
    expect(await screen.findByText('Picture')).toBeTruthy();
  });

  function mount(
    arrangement: string,
    blocks: readonly ContentBlock[] = [HEADING, QUOTE],
    editing = false,
  ) {
    const section: PageSection = {
      look: { ...emptyBlock('section', 'b1'), arrangement },
      blocks,
    };
    return TestBed.createComponent(SectionView, {
      bindings: [
        inputBinding('section', () => section),
        inputBinding('editing', () => editing),
      ],
    });
  }
});
