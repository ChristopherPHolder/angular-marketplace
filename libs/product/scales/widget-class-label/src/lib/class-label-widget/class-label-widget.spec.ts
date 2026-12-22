import { screen, within } from '@testing-library/dom';
import { mountOnListing } from '@marketplace/product/basics/testing';
import { ClassLabelWidget } from './class-label-widget';

describe(ClassLabelWidget, () => {
  it('points at the class of a washing machine', async () => {
    mountOnListing(ClassLabelWidget, {
      says: { energy: 'C', color: 'White' },
      fields: { energy: { label: 'Energy' } },
      options: {
        fields: ['energy'],
        classes: [
          { name: 'A' },
          { name: 'B' },
          { name: 'C', means: '58 kWh for 100 cycles' },
          { name: 'D' },
        ],
      },
    });

    const steps = await screen.findAllByRole('listitem');
    expect(steps.map((step) => step.getAttribute('aria-current'))).toEqual([
      null,
      null,
      'true',
      null,
    ]);
    expect(steps[2].textContent).toContain('Energy');
    expect(steps[2].textContent).toContain('58 kWh for 100 cycles');
  });

  it('shows several of a book of stamps with classes of its own', async () => {
    mountOnListing(ClassLabelWidget, {
      says: { centering: 'Superb', gum: 'Fine' },
      fields: { centering: { label: 'Centering' }, gum: { label: 'Gum' } },
      options: {
        classes: [{ name: 'Superb' }, { name: 'Very fine' }, { name: 'Fine' }],
      },
      design: 'badges',
    });

    const terms = await screen.findAllByRole('term');
    expect(terms.map((term) => term.textContent)).toEqual(['Centering', 'Gum']);
    expect(
      screen.getAllByRole('definition').map((one) => one.textContent.trim()),
    ).toEqual(['Superb', 'Fine']);
  });

  it('puts two of the same class on one step', async () => {
    mountOnListing(ClassLabelWidget, {
      says: { wet: 'B', fuel: 'B' },
      fields: { wet: { label: 'In the wet' }, fuel: { label: 'Fuel' } },
    });

    const second = (await screen.findAllByRole('listitem'))[1];
    expect(within(second).getByText('In the wet')).toBeTruthy();
    expect(within(second).getByText('Fuel')).toBeTruthy();
  });

  it('gives its place back when nothing has a class', async () => {
    const { host } = mountOnListing(ClassLabelWidget, {
      says: { energy: 'Unknown' },
    });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
