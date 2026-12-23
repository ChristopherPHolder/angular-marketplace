import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { campaignMother } from '@marketplace/entities/campaign/testing';
import { AdsAdLabel } from '../ads-ad-label/ads-ad-label';

describe(AdsAdLabel, () => {
  it('says who paid', async () => {
    TestBed.createComponent(AdsAdLabel, {
      bindings: [
        inputBinding('campaign', () =>
          campaignMother.build({ advertiserName: 'Harbour Supply' }),
        ),
      ],
    });

    expect(await screen.findByText('Ad')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Paid for by Harbour Supply')).toBeInstanceOf(
      HTMLElement,
    );
  });
});
