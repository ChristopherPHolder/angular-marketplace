import { screen } from '@testing-library/dom';
import { mountTemplate } from '@marketplace/core/layout/testing';
import { LinkHub } from './link-hub';

describe(LinkHub, () => {
  it('puts the extra part above the links', async () => {
    mountTemplate(LinkHub, 'landing', { options: { extraFirst: true } });

    const host = (await screen.findByText('the extra')).closest(
      'layout-landing-link-hub',
    );

    await expect.poll(() => host?.className).toBe('extra-first');
  });
});
