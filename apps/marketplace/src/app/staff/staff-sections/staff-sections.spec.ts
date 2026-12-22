import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { providePermissionsFake } from '@marketplace/core/permissions/testing';
import { StaffSections } from './staff-sections';

describe(StaffSections, () => {
  it('leads only where somebody may go', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMarket({
          market: 'homes',
          navigation: ['studio.themes', 'studio.texts', 'platform.usage'].map(
            (name) => ({
              label: name,
              path: name.replace('.', '/'),
              permission: `${name}.view`,
            }),
          ),
        }),
        providePermissionsFake('studio.texts.view'),
      ],
    });
    TestBed.createComponent(StaffSections);

    const link = await screen.findByRole('link', { name: 'Studio' });
    expect(link.getAttribute('href')).toBe('/homes/studio');
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
});
