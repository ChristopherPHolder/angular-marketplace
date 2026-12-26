import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideProofFakes } from '@marketplace/product/proof/testing';
import { ApprovalMarksWidget } from '../approval-marks-widget/approval-marks-widget';

const listing = listingMother.build({
  id: 'demo:1',
  attributes: {
    'approval-marks': [
      'CE',
      'GS tested safety',
      'Low emissions',
      'Recycled packaging',
    ],
  },
});

describe(ApprovalMarksWidget, () => {
  it('names them all', async () => {
    mountApprovalMarks();

    const all = await screen.findByRole('group', { name: 'Approval marks' });
    expect(all.querySelectorAll('ds-chip')).toHaveLength(4);
  });

  function mountApprovalMarks(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideProofFakes({ listings: [listing] }),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ApprovalMarksWidget);
  }
});
