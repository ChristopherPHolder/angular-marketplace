import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { SegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { provideAudiencesFakes } from '@marketplace/personalization/audiences/testing';
import { DefineAnAudiencePage } from '../define-an-audience-page/define-an-audience-page';

describe(DefineAnAudiencePage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Name: 'Harbour',
      'Who belongs to it': 'Whoever meets all conditions',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the audience' }),
    );

    expect(
      await screen.findByText('The audience is saved and being counted.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the audience' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(SegmentRepositoryFake).refuse(503);
    await fillInForm({
      Name: 'Harbour',
      'Who belongs to it': 'Whoever meets all conditions',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the audience' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideAudiencesFakes({ segments: [] }),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(DefineAnAudiencePage);
  }
});
