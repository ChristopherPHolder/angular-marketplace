import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  Notification,
  notificationTitle,
} from '@marketplace/entities/notification/model';
import { notificationMother } from '@marketplace/entities/notification/testing';
import { AlertsDigest } from '../alerts-digest/alerts-digest';

describe(AlertsDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = notificationMother.list(2);
    mountAlertsDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(notificationTitle));
  });

  function mountAlertsDigest(total: number, newest: readonly Notification[]) {
    TestBed.createComponent(AlertsDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
