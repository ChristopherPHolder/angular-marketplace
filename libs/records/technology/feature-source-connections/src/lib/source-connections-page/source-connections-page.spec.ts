import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  sourceConnectionMother,
  provideSourceConnectionRepositoryFake,
  SourceConnectionRepositoryFake,
} from '@marketplace/entities/source-connection/testing';
import { SourceConnectionsPage } from './source-connections-page';

describe(SourceConnectionsPage, () => {
  it('shows what there is', async () => {
    const one = sourceConnectionMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSourceConnectionRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SourceConnectionRepositoryFake).setSourceConnections([one]);
    TestBed.createComponent(SourceConnectionsPage);

    expect(
      (await screen.findAllByText(sourceConnectionTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
