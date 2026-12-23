import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  documentMother,
  provideDocumentRepositoryFake,
  DocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { DocumentsPage } from './documents-page';

describe(DocumentsPage, () => {
  it('shows what there is', async () => {
    const one = documentMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideDocumentRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(DocumentRepositoryFake).setDocuments([one]);
    TestBed.createComponent(DocumentsPage);

    expect(
      (await screen.findAllByText(documentTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
