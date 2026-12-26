import { screen, within } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { DistractionFree } from './distraction-free';

describe(DistractionFree, () => {
  it('puts the menu at the end of the page instead of behind a button', async () => {
    mountTemplate(DistractionFree, 'frame', { options: { menu: 'footer' } });

    const footer = await screen.findByRole('contentinfo');
    expect(within(footer).getByText('the navigation')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Menu' })).toBeNull();
  });
});
