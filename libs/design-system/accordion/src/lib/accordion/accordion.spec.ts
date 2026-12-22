import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AccordionItem } from '../accordion-item/accordion-item';
import { Accordion } from './accordion';

describe(Accordion, () => {
  it('opens and closes a section', async () => {
    const { toggle, getOpenSections } = await mountAccordion();

    await toggle('Shipping');
    await expect.poll(getOpenSections).toEqual(['Shipping']);

    await toggle('Shipping');
    await expect.poll(getOpenSections).toEqual([]);
  });

  it('keeps other sections open', async () => {
    const { toggle, getOpenSections } = await mountAccordion();

    await toggle('Shipping');
    await toggle('Returns');

    await expect.poll(getOpenSections).toEqual(['Shipping', 'Returns']);
  });

  it('closes the open section when only one may be open', async () => {
    const { single, toggle, getOpenSections } = await mountAccordion();
    single.set(true);

    await toggle('Returns');
    await expect.poll(getOpenSections).toEqual(['Returns']);
    await toggle('Shipping');

    await expect.poll(getOpenSections).toEqual(['Shipping']);
  });

  it('leaves a disabled section closed', async () => {
    const { toggle, getOpenSections } = await mountAccordion();

    await toggle('Warranty');
    await toggle('Returns');

    await expect.poll(getOpenSections).toEqual(['Returns']);
  });
});

async function mountAccordion() {
  const single = signal(false);

  @Component({
    imports: [Accordion, AccordionItem],
    template: `<ds-accordion [single]="single()">
      <ds-accordion-item heading="Shipping">Two days</ds-accordion-item>
      <ds-accordion-item heading="Returns">Thirty days</ds-accordion-item>
      <ds-accordion-item heading="Warranty" disabled>None</ds-accordion-item>
    </ds-accordion>`,
  })
  class Host {
    protected readonly single = single;
  }

  TestBed.createComponent(Host);
  await screen.findByText('Shipping');

  return {
    single,
    toggle: (heading: string) => userEvent.click(screen.getByText(heading)),
    getOpenSections: () =>
      screen
        .getAllByRole<HTMLDetailsElement>('group')
        .filter((section) => section.open)
        .map((section) => section.querySelector('.heading')?.textContent),
  };
}
