import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { Magazine } from './magazine';

describe(Magazine, () => {
  it('calls the smaller stories what the market calls them', async () => {
    mountTemplate(Magazine, 'landing', {
      options: { extraTitle: 'Fresh from the studio' },
    });

    expect(
      await screen.findByRole('heading', { name: 'Fresh from the studio' }),
    ).toBeTruthy();
  });
});
