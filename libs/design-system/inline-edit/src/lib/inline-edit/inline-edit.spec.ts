import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { InlineEdit } from './inline-edit';

describe(InlineEdit, () => {
  it('keeps the change with Enter and gives the focus back', async () => {
    const { listing, field } = await editTitle();

    await userEvent.clear(field);
    await userEvent.type(field, 'Red kayak{Enter}');

    const text = await screen.findByRole('button', { name: /Red kayak/ });
    await expect.poll(() => document.activeElement).toBe(text);
    expect(listing.saved).toEqual(['Red kayak']);
  });

  it('drops the change with Escape', async () => {
    const { listing, field } = await editTitle();

    await userEvent.type(field, ' XL{Escape}');

    expect(
      await screen.findByRole('button', { name: /^Blue kayak/ }),
    ).toBeTruthy();
    expect(listing.saved).toEqual([]);
  });

  it('keeps the change when someone goes on', async () => {
    const { listing, field } = await editTitle();
    await userEvent.type(field, ' XL');

    await userEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(listing.title()).toBe('Blue kayak XL');
  });

  it("doesn't keep an empty text that is required", async () => {
    const { listing, field } = await editTitle();

    await userEvent.clear(field);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    await expect.poll(() => field.getAttribute('aria-invalid')).toBe('true');
    expect(document.activeElement).toBe(field);
    expect(listing.title()).toBe('Blue kayak');
  });
});

async function editTitle() {
  const { componentInstance: listing } = TestBed.createComponent(Listing);
  await userEvent.click(
    await screen.findByRole('button', { name: /Edit title/ }),
  );
  const field = await screen.findByRole<HTMLInputElement>('textbox', {
    name: 'Title',
  });
  await expect.poll(() => document.activeElement).toBe(field);
  return { listing, field };
}

@Component({
  imports: [InlineEdit],
  template: `
    <ds-inline-edit
      label="Title"
      editLabel="Edit title"
      saveLabel="Save"
      cancelLabel="Cancel"
      [required]="true"
      [(value)]="title"
      (saved)="saved.push($event)"
    />
    <button>Next</button>
  `,
})
class Listing {
  readonly title = signal('Blue kayak');
  readonly saved: string[] = [];
}
