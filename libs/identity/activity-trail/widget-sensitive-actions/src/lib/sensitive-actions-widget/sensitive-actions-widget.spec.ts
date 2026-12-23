import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SensitiveActionsWidget } from '../sensitive-actions-widget/sensitive-actions-widget';

describe(SensitiveActionsWidget, () => {
  it('has a row for each, below one that names the columns', async () => {
    mountSensitiveActions();

    expect(await screen.findAllByRole('columnheader')).toHaveLength(3);
    await expect.poll(() => screen.getAllByRole('row').length).toBe(4);
  });

  it('says what matters', async () => {
    mountSensitiveActions();

    expect((await screen.findAllByText('Kim Berg')).length).toBeGreaterThan(0);
  });

  function mountSensitiveActions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SensitiveActionsWidget);
  }
});
