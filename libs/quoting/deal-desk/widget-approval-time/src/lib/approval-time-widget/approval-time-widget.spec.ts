import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { ApprovalTimeWidget } from '../approval-time-widget/approval-time-widget';

describe(ApprovalTimeWidget, () => {
  it('numbers the steps in their order', async () => {
    mountApprovalTime();

    const steps = await screen.findAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(steps[1].textContent).toMatch(/^\s*2\s*Margin is checked/);
  });

  it('says what matters', async () => {
    mountApprovalTime();

    expect((await screen.findAllByText('It arrives')).length).toBeGreaterThan(
      0,
    );
  });

  function mountApprovalTime(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(ApprovalTimeWidget);
  }
});
