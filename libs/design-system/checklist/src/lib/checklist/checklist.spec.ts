import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ChecklistItem } from '../checklist-item/checklist-item';
import { Checklist } from './checklist';

describe(Checklist, () => {
  it('counts what is done', async () => {
    const { hasPhoto } = mountChecklist();
    const meter = await screen.findByRole('meter', { name: 'Your profile' });
    expect(meter.getAttribute('aria-valuenow')).toBe('1');
    expect(meter.getAttribute('aria-valuemax')).toBe('2');

    hasPhoto.set(true);

    await expect.poll(() => meter.getAttribute('aria-valuenow')).toBe('2');
  });

  it('says what is left to people who can’t see the signs', async () => {
    mountChecklist();

    expect(await screen.findByRole('img', { name: 'Still to do' })).toBeInstanceOf(
      Element,
    );
  });
});

function mountChecklist() {
  const { componentInstance } = TestBed.createComponent(Profile);
  return componentInstance;
}

@Component({
  imports: [Checklist, ChecklistItem],
  template: `<ds-checklist heading="Your profile" valueText="1 of 2 done">
    <ds-checklist-item done doneLabel="Done">Your name</ds-checklist-item>
    <ds-checklist-item
      [done]="hasPhoto()"
      doneLabel="Done"
      openLabel="Still to do"
      >A photo</ds-checklist-item
    >
  </ds-checklist>`,
})
class Profile {
  readonly hasPhoto = signal(false);
}
