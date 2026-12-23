import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSegmentsFakes } from '@marketplace/customers/segments/testing';
import { SegmentRepositoryFake } from '@marketplace/entities/segment/testing';
import { BuildASegmentPage } from '../build-a-segment-page/build-a-segment-page';

describe(BuildASegmentPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({
      Name: 'Harbour',
      'Who belongs to it': 'Whoever meets all conditions',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the segment' }),
    );

    expect(
      await screen.findByText('Saved. It fills itself from now on.'),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(SegmentRepositoryFake).getSegments()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the segment' }),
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
      await screen.findByRole('button', { name: 'Save the segment' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideSegmentsFakes({ segments: [] }), provideRouter([])],
    });
    TestBed.createComponent(BuildASegmentPage);
  }
});
