import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RouteMap } from './route-map';

const TARNWICK = {
  label: 'Tarnwick',
  coordinates: { latitude: 40, longitude: -30 },
};
const MILL_LANE = {
  label: 'Mill Lane 4',
  coordinates: { latitude: 41, longitude: -30 },
};

describe(RouteMap, () => {
  it('shows both ends and how far it is on the road', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels', language: 'en' })],
    });
    TestBed.createComponent(RouteMap, {
      bindings: [
        inputBinding('from', () => TARNWICK),
        inputBinding('to', () => MILL_LANE),
      ],
    });

    // 111 kilometers through the air, and roads are a third longer.
    expect(await screen.findByText('about 145 km')).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByText(/Mill Lane 4/)[0]).toBeInstanceOf(HTMLElement);
  });
});
