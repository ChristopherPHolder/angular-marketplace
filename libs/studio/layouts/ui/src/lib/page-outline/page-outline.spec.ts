import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { PageOutline } from './page-outline';

describe(PageOutline, () => {
  it('shows what stands where, also where nothing does', async () => {
    TestBed.createComponent(PageOutline, {
      bindings: [
        inputBinding('places', () => ['hero', 'main']),
        inputBinding('slots', () => ({
          main: [
            {
              arrange: 'even-grid',
              widgets: [
                { widget: 'discovery/deals/deal-of-the-day' },
                { widget: 'blocks/banners/banner', label: 'Winter sale' },
              ],
            },
          ],
        })),
      ],
    });

    await screen.findByRole('heading', { name: 'Hero' });
    const main = screen.getByRole('heading', { name: 'Main' }).parentElement;
    expect(
      within(main as HTMLElement)
        .getAllByRole('listitem')
        .map(({ textContent }) => textContent),
    ).toEqual(['Deal of the day', 'Winter sale']);
    expect(screen.getByText('Even grid')).toBeTruthy();
  });
});
