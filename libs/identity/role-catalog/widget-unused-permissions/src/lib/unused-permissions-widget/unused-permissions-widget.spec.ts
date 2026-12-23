import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { UnusedPermissionsWidget } from '../unused-permissions-widget/unused-permissions-widget';

describe(UnusedPermissionsWidget, () => {
  it('counts what is there', async () => {
    mountUnusedPermissions();

    expect(await screen.findByText('3 of 5')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountUnusedPermissions();

    expect(
      (await screen.findAllByText('Delete markets')).length,
    ).toBeGreaterThan(0);
  });

  function mountUnusedPermissions(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(UnusedPermissionsWidget);
  }
});
